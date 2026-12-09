import { afterEach, describe, expect, it } from "vitest";
import { getGiftRepository } from "@/lib/storage/giftRepository";
import { createDefaultGift } from "@/lib/giftDefaults";

describe("LOVIQUE GiftRepository local server persistence", () => {
  const repo = getGiftRepository();
  const createdIds: { id: string; creatorId: string }[] = [];

  afterEach(async () => {
    for (const item of createdIds.splice(0)) {
      await repo.deleteGift(item.id, item.creatorId);
    }
  });

  it("saves, fetches by id and slug, lists by creator, and enforces owner-only deletion", async () => {
    const gift = createDefaultGift();
    gift.creatorId = "cr_test_owner_A";
    gift.recipient.name = "Sophia";
    gift.status = "published";
    createdIds.push({ id: gift.id, creatorId: gift.creatorId });

    await repo.saveGift(gift);

    const byId = await repo.getGiftById(gift.id);
    expect(byId?.recipient.name).toBe("Sophia");

    const bySlug = await repo.getGiftBySlug(gift.slug);
    expect(bySlug?.id).toBe(gift.id);

    const listA = await repo.listGiftsByCreator("cr_test_owner_A");
    expect(listA.some((g) => g.id === gift.id)).toBe(true);

    const listB = await repo.listGiftsByCreator("cr_other_user");
    expect(listB.some((g) => g.id === gift.id)).toBe(false);

    // Non-owner cannot delete
    const denied = await repo.deleteGift(gift.id, "cr_other_user");
    expect(denied).toBe(false);

    // Owner can delete
    const deleted = await repo.deleteGift(gift.id, "cr_test_owner_A");
    expect(deleted).toBe(true);
    expect(await repo.getGiftById(gift.id)).toBeNull();
  });

  it("stores private media, retrieves it, and deletes it when the gift is deleted", async () => {
    const gift = createDefaultGift();
    gift.creatorId = "cr_media_owner";
    createdIds.push({ id: gift.id, creatorId: gift.creatorId });
    await repo.saveGift(gift);

    const payload = Buffer.from("lovique-private-image-bytes");
    const saved = await repo.saveMedia(payload, {
      giftId: gift.id,
      creatorId: gift.creatorId,
      fileName: "memory.png",
      mimeType: "image/png",
      sizeBytes: payload.byteLength,
      kind: "image",
    });

    const retrieved = await repo.getMedia(saved.mediaId);
    expect(retrieved?.buffer.toString()).toBe("lovique-private-image-bytes");
    expect(retrieved?.meta.mimeType).toBe("image/png");

    // Deleting the gift also cleans up its private media
    await repo.deleteGift(gift.id, gift.creatorId);
    expect(await repo.getMedia(saved.mediaId)).toBeNull();
  });
});
