import fs from "node:fs/promises";
import path from "node:path";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { nanoid } from "nanoid";
import type { GiftProject } from "@/types/gift";

export type StorageMode = "supabase" | "local-server" | "ephemeral-tmp";

export interface StoredMediaMeta {
  mediaId: string;
  giftId: string;
  creatorId: string;
  fileName: string;
  mimeType: string;
  sizeBytes: number;
  kind: "image" | "audio";
  storagePath: string;
  createdAt: string;
}

export interface GiftRepository {
  mode: StorageMode;
  saveGift(gift: GiftProject): Promise<GiftProject>;
  getGiftById(id: string): Promise<GiftProject | null>;
  getGiftBySlug(slug: string): Promise<GiftProject | null>;
  listGiftsByCreator(creatorId: string): Promise<GiftProject[]>;
  deleteGift(id: string, creatorId: string): Promise<boolean>;
  saveMedia(
    buffer: Buffer,
    meta: Omit<StoredMediaMeta, "mediaId" | "storagePath" | "createdAt">
  ): Promise<StoredMediaMeta>;
  getMedia(mediaId: string): Promise<{ meta: StoredMediaMeta; buffer: Buffer } | null>;
  deleteMedia(mediaId: string, creatorId: string): Promise<boolean>;
}

const IS_VERCEL_RUNTIME = Boolean(process.env.VERCEL);
const DATA_ROOT = IS_VERCEL_RUNTIME
  ? path.join("/tmp", ".lovique-data")
  : path.join(process.cwd(), ".lovique-data");
const GIFTS_DIR = path.join(DATA_ROOT, "gifts");
const MEDIA_DIR = path.join(DATA_ROOT, "media");

async function ensureLocalDirs() {
  await fs.mkdir(GIFTS_DIR, { recursive: true });
  await fs.mkdir(MEDIA_DIR, { recursive: true });
}

function sanitizeId(raw: string): string {
  return raw.replace(/[^a-zA-Z0-9_-]/g, "");
}

class LocalServerGiftRepository implements GiftRepository {
  mode: StorageMode = IS_VERCEL_RUNTIME ? "ephemeral-tmp" : "local-server";

  async saveGift(gift: GiftProject): Promise<GiftProject> {
    await ensureLocalDirs();
    const safeId = sanitizeId(gift.id);
    const filePath = path.join(GIFTS_DIR, `${safeId}.json`);
    await fs.writeFile(filePath, JSON.stringify(gift, null, 2), "utf-8");
    return gift;
  }

  async getGiftById(id: string): Promise<GiftProject | null> {
    await ensureLocalDirs();
    const safeId = sanitizeId(id);
    if (!safeId) return null;
    try {
      const raw = await fs.readFile(path.join(GIFTS_DIR, `${safeId}.json`), "utf-8");
      return JSON.parse(raw) as GiftProject;
    } catch {
      return null;
    }
  }

  async getGiftBySlug(slug: string): Promise<GiftProject | null> {
    await ensureLocalDirs();
    const files = await fs.readdir(GIFTS_DIR);
    for (const f of files) {
      if (!f.endsWith(".json")) continue;
      try {
        const raw = await fs.readFile(path.join(GIFTS_DIR, f), "utf-8");
        const gift = JSON.parse(raw) as GiftProject;
        if (gift.slug === slug) return gift;
      } catch {
        // skip corrupted file
      }
    }
    return null;
  }

  async listGiftsByCreator(creatorId: string): Promise<GiftProject[]> {
    await ensureLocalDirs();
    const files = await fs.readdir(GIFTS_DIR);
    const results: GiftProject[] = [];
    for (const f of files) {
      if (!f.endsWith(".json")) continue;
      try {
        const raw = await fs.readFile(path.join(GIFTS_DIR, f), "utf-8");
        const gift = JSON.parse(raw) as GiftProject;
        if (gift.creatorId === creatorId) {
          results.push(gift);
        }
      } catch {
        // ignore
      }
    }
    return results.sort((a, b) => (b.updatedAt || "").localeCompare(a.updatedAt || ""));
  }

  async deleteGift(id: string, creatorId: string): Promise<boolean> {
    const existing = await this.getGiftById(id);
    if (!existing || existing.creatorId !== creatorId) return false;
    const safeId = sanitizeId(id);
    await fs.unlink(path.join(GIFTS_DIR, `${safeId}.json`)).catch(() => {});

    // Also delete private media attached to this gift
    const mediaFiles = await fs.readdir(MEDIA_DIR).catch(() => []);
    for (const f of mediaFiles) {
      if (!f.endsWith(".meta.json")) continue;
      try {
        const metaRaw = await fs.readFile(path.join(MEDIA_DIR, f), "utf-8");
        const meta = JSON.parse(metaRaw) as StoredMediaMeta;
        if (meta.giftId === id && meta.creatorId === creatorId) {
          await fs.unlink(path.join(MEDIA_DIR, f)).catch(() => {});
          await fs.unlink(meta.storagePath).catch(() => {});
        }
      } catch {
        // ignore
      }
    }
    return true;
  }

  async saveMedia(
    buffer: Buffer,
    meta: Omit<StoredMediaMeta, "mediaId" | "storagePath" | "createdAt">
  ): Promise<StoredMediaMeta> {
    await ensureLocalDirs();
    const mediaId = `med_${nanoid(16)}`;
    const binPath = path.join(MEDIA_DIR, `${mediaId}.bin`);
    const metaPath = path.join(MEDIA_DIR, `${mediaId}.meta.json`);
    const fullMeta: StoredMediaMeta = {
      ...meta,
      mediaId,
      storagePath: binPath,
      createdAt: new Date().toISOString(),
    };
    await fs.writeFile(binPath, buffer);
    await fs.writeFile(metaPath, JSON.stringify(fullMeta, null, 2), "utf-8");
    return fullMeta;
  }

  async getMedia(mediaId: string): Promise<{ meta: StoredMediaMeta; buffer: Buffer } | null> {
    await ensureLocalDirs();
    const safeId = sanitizeId(mediaId);
    if (!safeId) return null;
    try {
      const metaRaw = await fs.readFile(path.join(MEDIA_DIR, `${safeId}.meta.json`), "utf-8");
      const meta = JSON.parse(metaRaw) as StoredMediaMeta;
      const buffer = await fs.readFile(meta.storagePath);
      return { meta, buffer };
    } catch {
      return null;
    }
  }

  async deleteMedia(mediaId: string, creatorId: string): Promise<boolean> {
    const found = await this.getMedia(mediaId);
    if (!found || found.meta.creatorId !== creatorId) return false;
    const safeId = sanitizeId(mediaId);
    await fs.unlink(path.join(MEDIA_DIR, `${safeId}.meta.json`)).catch(() => {});
    await fs.unlink(found.meta.storagePath).catch(() => {});
    return true;
  }
}

class SupabaseGiftRepository implements GiftRepository {
  mode: StorageMode = "supabase";
  private client: SupabaseClient;
  private bucket: string;

  constructor(url: string, serviceKey: string) {
    this.client = createClient(url, serviceKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    this.bucket = process.env.SUPABASE_MEDIA_BUCKET || "lovique-private-media";
  }

  async saveGift(gift: GiftProject): Promise<GiftProject> {
    const { error } = await this.client.from("lovique_gifts").upsert({
      id: gift.id,
      slug: gift.slug,
      creator_id: gift.creatorId,
      status: gift.status,
      payload: gift,
      created_at: gift.createdAt,
      updated_at: gift.updatedAt,
      published_at: gift.publishedAt ?? null,
    });
    if (error) throw new Error(error.message);
    return gift;
  }

  async getGiftById(id: string): Promise<GiftProject | null> {
    const { data, error } = await this.client
      .from("lovique_gifts")
      .select("payload")
      .eq("id", id)
      .maybeSingle();
    if (error || !data) return null;
    return data.payload as GiftProject;
  }

  async getGiftBySlug(slug: string): Promise<GiftProject | null> {
    const { data, error } = await this.client
      .from("lovique_gifts")
      .select("payload")
      .eq("slug", slug)
      .maybeSingle();
    if (error || !data) return null;
    return data.payload as GiftProject;
  }

  async listGiftsByCreator(creatorId: string): Promise<GiftProject[]> {
    const { data, error } = await this.client
      .from("lovique_gifts")
      .select("payload")
      .eq("creator_id", creatorId)
      .order("updated_at", { ascending: false });
    if (error || !data) return [];
    return data.map((row) => row.payload as GiftProject);
  }

  async deleteGift(id: string, creatorId: string): Promise<boolean> {
    // Clean up all private media files and rows associated with this gift
    const { data: mediaRows } = await this.client
      .from("lovique_media")
      .select("storage_path")
      .eq("gift_id", id)
      .eq("creator_id", creatorId);

    if (mediaRows && mediaRows.length > 0) {
      const paths = mediaRows.map((r) => r.storage_path).filter(Boolean);
      if (paths.length > 0) {
        await this.client.storage.from(this.bucket).remove(paths);
      }
      await this.client
        .from("lovique_media")
        .delete()
        .eq("gift_id", id)
        .eq("creator_id", creatorId);
    }

    const { error } = await this.client
      .from("lovique_gifts")
      .delete()
      .eq("id", id)
      .eq("creator_id", creatorId);
    return !error;
  }

  async saveMedia(
    buffer: Buffer,
    meta: Omit<StoredMediaMeta, "mediaId" | "storagePath" | "createdAt">
  ): Promise<StoredMediaMeta> {
    const mediaId = `med_${nanoid(16)}`;
    const storagePath = `${meta.creatorId}/${meta.giftId}/${mediaId}`;
    const { error: uploadErr } = await this.client.storage
      .from(this.bucket)
      .upload(storagePath, buffer, { contentType: meta.mimeType, upsert: false });
    if (uploadErr) throw new Error(uploadErr.message);

    const fullMeta: StoredMediaMeta = {
      ...meta,
      mediaId,
      storagePath,
      createdAt: new Date().toISOString(),
    };
    const { error: dbErr } = await this.client.from("lovique_media").insert({
      media_id: mediaId,
      gift_id: meta.giftId,
      creator_id: meta.creatorId,
      file_name: meta.fileName,
      mime_type: meta.mimeType,
      size_bytes: meta.sizeBytes,
      kind: meta.kind,
      storage_path: storagePath,
      created_at: fullMeta.createdAt,
    });
    if (dbErr) throw new Error(dbErr.message);
    return fullMeta;
  }

  async getMedia(mediaId: string): Promise<{ meta: StoredMediaMeta; buffer: Buffer } | null> {
    const { data, error } = await this.client
      .from("lovique_media")
      .select("*")
      .eq("media_id", mediaId)
      .maybeSingle();
    if (error || !data) return null;

    const { data: blob, error: dlErr } = await this.client.storage
      .from(this.bucket)
      .download(data.storage_path);
    if (dlErr || !blob) return null;

    const arrayBuffer = await blob.arrayBuffer();
    return {
      meta: {
        mediaId: data.media_id,
        giftId: data.gift_id,
        creatorId: data.creator_id,
        fileName: data.file_name,
        mimeType: data.mime_type,
        sizeBytes: data.size_bytes,
        kind: data.kind,
        storagePath: data.storage_path,
        createdAt: data.created_at,
      },
      buffer: Buffer.from(arrayBuffer),
    };
  }

  async deleteMedia(mediaId: string, creatorId: string): Promise<boolean> {
    const { data } = await this.client
      .from("lovique_media")
      .select("storage_path")
      .eq("media_id", mediaId)
      .eq("creator_id", creatorId)
      .maybeSingle();
    if (!data) return false;
    await this.client.storage.from(this.bucket).remove([data.storage_path]);
    await this.client
      .from("lovique_media")
      .delete()
      .eq("media_id", mediaId)
      .eq("creator_id", creatorId);
    return true;
  }
}

let cachedRepo: GiftRepository | null = null;

export function getGiftRepository(): GiftRepository {
  if (cachedRepo) return cachedRepo;
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (supabaseUrl && serviceKey) {
    cachedRepo = new SupabaseGiftRepository(supabaseUrl, serviceKey);
  } else {
    cachedRepo = new LocalServerGiftRepository();
  }
  return cachedRepo;
}
