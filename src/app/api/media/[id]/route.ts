import { NextResponse } from "next/server";
import { getGiftRepository } from "@/lib/storage/giftRepository";
import {
  getCreatorIdFromCookies,
  hasGiftUnlockCookie,
  isGiftExpired,
} from "@/lib/server/security";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const repo = getGiftRepository();
  const found = await repo.getMedia(id);

  if (!found) {
    return NextResponse.json({ error: "Media not found" }, { status: 404 });
  }

  const creatorId = await getCreatorIdFromCookies();
  const isOwner = Boolean(creatorId && creatorId === found.meta.creatorId);

  if (!isOwner) {
    // Only serve private media publicly if attached to a published, non-expired, unlocked gift
    const gift = await repo.getGiftById(found.meta.giftId);
    if (!gift || gift.status !== "published" || isGiftExpired(gift)) {
      return NextResponse.json({ error: "Private media access denied" }, { status: 403 });
    }

    const isLocked =
      Boolean(gift.privacy.passwordProtected && gift.privacy.passwordHash) ||
      Boolean(gift.privacy.recipientNameLock);

    if (isLocked) {
      const unlocked = await hasGiftUnlockCookie(gift.slug);
      if (!unlocked) {
        return NextResponse.json({ error: "Gift is locked" }, { status: 403 });
      }
    }
  }

  return new NextResponse(new Uint8Array(found.buffer), {
    status: 200,
    headers: {
      "Content-Type": found.meta.mimeType || "application/octet-stream",
      "Cache-Control": "private, max-age=3600",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const repo = getGiftRepository();
  const creatorId = await getCreatorIdFromCookies();

  if (!creatorId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const deleted = await repo.deleteMedia(id, creatorId);
  if (!deleted) {
    return NextResponse.json({ error: "Media not found or forbidden" }, { status: 404 });
  }

  return NextResponse.json({ deleted: true });
}
