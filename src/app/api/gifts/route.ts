import { NextResponse } from "next/server";
import { nanoid } from "nanoid";
import { getGiftRepository } from "@/lib/storage/giftRepository";
import {
  getCreatorCookieOptions,
  getCreatorIdFromCookies,
  getOrCreateCreatorId,
  hashSecret,
  toGiftSummary,
} from "@/lib/server/security";
import type { GiftProject } from "@/types/gift";

export async function GET() {
  const repo = getGiftRepository();
  const creatorId = await getCreatorIdFromCookies();
  if (!creatorId) {
    return NextResponse.json({ gifts: [], storageMode: repo.mode });
  }
  const gifts = await repo.listGiftsByCreator(creatorId);
  return NextResponse.json({
    gifts: gifts.map(toGiftSummary),
    storageMode: repo.mode,
  });
}

export async function POST(request: Request) {
  try {
    const repo = getGiftRepository();
    const { creatorId, cookieValue } = await getOrCreateCreatorId();
    const incoming = (await request.json()) as Partial<GiftProject>;

    if (!incoming || typeof incoming !== "object" || !incoming.recipient || !incoming.theme) {
      return NextResponse.json({ error: "Invalid gift payload." }, { status: 400 });
    }

    const existing = incoming.id ? await repo.getGiftById(incoming.id) : null;
    if (existing && existing.creatorId !== creatorId) {
      return NextResponse.json({ error: "Forbidden: you do not own this gift." }, { status: 403 });
    }

    const now = new Date().toISOString();
    const giftId = existing?.id || incoming.id || `gift_${nanoid(12)}`;
    const slug = existing?.slug || incoming.slug || nanoid(16);

    // Handle password hashing safely server-side; never persist plaintext pendingPassword
    const incomingPrivacy = incoming.privacy ?? {
      passwordProtected: false,
      recipientNameLock: false,
      expiresAt: null,
      hideFromSearchEngines: true,
    };

    let passwordHash = existing?.privacy.passwordHash;
    if (!incomingPrivacy.passwordProtected) {
      passwordHash = undefined;
    } else if (incomingPrivacy.pendingPassword && incomingPrivacy.pendingPassword.trim().length > 0) {
      passwordHash = hashSecret(incomingPrivacy.pendingPassword.trim());
    }

    const status = incoming.status === "published" ? "published" : "draft";
    if (status === "published" && !incoming.recipient.name?.trim()) {
      return NextResponse.json(
        { error: "Recipient name is required before publishing." },
        { status: 400 }
      );
    }

    const savedGift: GiftProject = {
      ...(incoming as GiftProject),
      id: giftId,
      slug,
      creatorId,
      status,
      privacy: {
        passwordProtected: Boolean(incomingPrivacy.passwordProtected && passwordHash),
        passwordHash,
        recipientNameLock: Boolean(incomingPrivacy.recipientNameLock),
        recipientNameHint: incomingPrivacy.recipientNameHint?.trim() || undefined,
        expiresAt: incomingPrivacy.expiresAt || null,
        hideFromSearchEngines: incomingPrivacy.hideFromSearchEngines !== false,
      },
      createdAt: existing?.createdAt || incoming.createdAt || now,
      updatedAt: now,
      publishedAt:
        status === "published"
          ? existing?.publishedAt || now
          : existing?.publishedAt ?? null,
    };

    await repo.saveGift(savedGift);

    // Strip passwordHash from response
    const clientGift: GiftProject = {
      ...savedGift,
      privacy: {
        ...savedGift.privacy,
        passwordHash: savedGift.privacy.passwordHash ? "set" : undefined,
      },
    };

    const res = NextResponse.json({ gift: clientGift, storageMode: repo.mode });
    const cookieOpts = getCreatorCookieOptions();
    res.cookies.set(cookieOpts.name, cookieValue, cookieOpts);
    return res;
  } catch (err) {
    const detail = err instanceof Error ? err.message : "Unknown server error";
    console.error("POST /api/gifts error:", detail);
    return NextResponse.json(
      { error: `Failed to save gift: ${detail}` },
      { status: 500 }
    );
  }
}
