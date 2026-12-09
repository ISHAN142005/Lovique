import { NextResponse } from "next/server";
import { getGiftRepository } from "@/lib/storage/giftRepository";
import { getCreatorIdFromCookies } from "@/lib/server/security";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const repo = getGiftRepository();
  const creatorId = await getCreatorIdFromCookies();
  if (!creatorId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const gift = await repo.getGiftById(id);
  if (!gift || gift.creatorId !== creatorId) {
    return NextResponse.json({ error: "Gift not found" }, { status: 404 });
  }

  return NextResponse.json({
    gift: {
      ...gift,
      privacy: {
        ...gift.privacy,
        passwordHash: gift.privacy.passwordHash ? "set" : undefined,
      },
    },
    storageMode: repo.mode,
  });
}

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const repo = getGiftRepository();
  const creatorId = await getCreatorIdFromCookies();
  if (!creatorId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const gift = await repo.getGiftById(id);
  if (!gift || gift.creatorId !== creatorId) {
    return NextResponse.json({ error: "Gift not found" }, { status: 404 });
  }

  const body = (await request.json()) as { status?: "draft" | "published" };
  if (body.status && (body.status === "draft" || body.status === "published")) {
    gift.status = body.status;
    gift.updatedAt = new Date().toISOString();
    if (body.status === "published" && !gift.publishedAt) {
      gift.publishedAt = gift.updatedAt;
    }
    await repo.saveGift(gift);
  }

  return NextResponse.json({
    ok: true,
    status: gift.status,
    storageMode: repo.mode,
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

  const deleted = await repo.deleteGift(id, creatorId);
  if (!deleted) {
    return NextResponse.json({ error: "Gift not found" }, { status: 404 });
  }

  return NextResponse.json({ deleted: true });
}
