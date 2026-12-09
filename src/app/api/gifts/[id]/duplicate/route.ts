import { NextResponse } from "next/server";
import { nanoid } from "nanoid";
import { getGiftRepository } from "@/lib/storage/giftRepository";
import { getCreatorIdFromCookies, toGiftSummary } from "@/lib/server/security";
import type { GiftProject } from "@/types/gift";

export async function POST(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const repo = getGiftRepository();
  const creatorId = await getCreatorIdFromCookies();
  if (!creatorId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const source = await repo.getGiftById(id);
  if (!source || source.creatorId !== creatorId) {
    return NextResponse.json({ error: "Gift not found" }, { status: 404 });
  }

  const now = new Date().toISOString();
  const clone: GiftProject = {
    ...source,
    id: `gift_${nanoid(12)}`,
    slug: nanoid(16),
    status: "draft",
    recipient: {
      ...source.recipient,
      name: source.recipient.name ? `${source.recipient.name} (Copy)` : "Untitled Copy",
    },
    createdAt: now,
    updatedAt: now,
    publishedAt: null,
  };

  await repo.saveGift(clone);
  return NextResponse.json({ gift: toGiftSummary(clone) });
}
