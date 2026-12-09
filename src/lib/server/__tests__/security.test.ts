import { describe, expect, it } from "vitest";
import {
  hashSecret,
  isGiftExpired,
  signToken,
  toPublicGiftPayload,
  verifySecret,
  verifySignedToken,
} from "@/lib/server/security";
import { createDefaultGift } from "@/lib/giftDefaults";

describe("LOVIQUE server security & privacy helpers", () => {
  it("signs and verifies creator/unlock tokens and rejects tampered tokens", () => {
    const token = signToken("cr_test123456");
    expect(verifySignedToken(token)).toBe("cr_test123456");
    expect(verifySignedToken(`${token}tampered`)).toBeNull();
    expect(verifySignedToken("invalid-no-dot")).toBeNull();
  });

  it("hashes and verifies gift passwords safely with scrypt", () => {
    const hash = hashSecret("peonies-forever");
    expect(hash).not.toContain("peonies-forever");
    expect(verifySecret("peonies-forever", hash)).toBe(true);
    expect(verifySecret("wrong-pass", hash)).toBe(false);
  });

  it("strips private creatorId and passwordHash from PublicGiftPayload", () => {
    const gift = createDefaultGift();
    gift.creatorId = "cr_secret_owner";
    gift.privacy.passwordProtected = true;
    gift.privacy.passwordHash = hashSecret("secret");

    const publicPayload = toPublicGiftPayload(gift) as unknown as Record<string, unknown>;
    expect(publicPayload.creatorId).toBeUndefined();
    expect(publicPayload.privacy).toBeUndefined();
    expect(publicPayload.slug).toBe(gift.slug);
  });

  it("detects expired and active gift dates accurately", () => {
    const gift = createDefaultGift();
    gift.privacy.expiresAt = new Date(Date.now() - 60_000).toISOString();
    expect(isGiftExpired(gift)).toBe(true);

    gift.privacy.expiresAt = new Date(Date.now() + 86_400_000).toISOString();
    expect(isGiftExpired(gift)).toBe(false);

    gift.privacy.expiresAt = null;
    expect(isGiftExpired(gift)).toBe(false);
  });
});
