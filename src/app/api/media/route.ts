import { NextResponse } from "next/server";
import { getGiftRepository } from "@/lib/storage/giftRepository";
import { getCreatorCookieOptions, getOrCreateCreatorId } from "@/lib/server/security";
import { validateAudioFile, validateImageFile } from "@/lib/mediaValidation";

export async function POST(request: Request) {
  try {
    const repo = getGiftRepository();
    const { creatorId, cookieValue } = await getOrCreateCreatorId();

    const formData = await request.formData();
    const file = formData.get("file");
    const giftId = String(formData.get("giftId") || "draft");
    const kind = formData.get("kind") === "audio" ? "audio" : "image";

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "No file provided." }, { status: 400 });
    }

    const check =
      kind === "audio"
        ? validateAudioFile({ type: file.type, size: file.size, name: file.name })
        : validateImageFile({ type: file.type, size: file.size, name: file.name });

    if (!check.valid) {
      return NextResponse.json({ error: check.error }, { status: 400 });
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const safeFileName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_").slice(0, 100);
    const normalizedMime = file.type.split(";")[0].trim().toLowerCase();

    const saved = await repo.saveMedia(buffer, {
      giftId,
      creatorId,
      fileName: safeFileName,
      mimeType: normalizedMime,
      sizeBytes: buffer.byteLength,
      kind,
    });

    const res = NextResponse.json({
      mediaId: saved.mediaId,
      url: `/api/media/${saved.mediaId}`,
      fileName: saved.fileName,
      mimeType: saved.mimeType,
      sizeBytes: saved.sizeBytes,
    });

    const cookieOpts = getCreatorCookieOptions();
    res.cookies.set(cookieOpts.name, cookieValue, cookieOpts);
    return res;
  } catch (err) {
    console.error("POST /api/media error:", err);
    return NextResponse.json({ error: "Failed to store private media." }, { status: 500 });
  }
}
