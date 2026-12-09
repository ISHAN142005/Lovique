import crypto from "node:crypto";
import { cookies } from "next/headers";
import { nanoid } from "nanoid";
import type { GiftProject, GiftSummary, PublicGiftPayload } from "@/types/gift";

const CREATOR_COOKIE = "lovique_creator";
const UNLOCK_COOKIE_PREFIX = "lovique_unlock_";

function getSigningSecret(): string {
  return (
    process.env.LOVIQUE_SESSION_SECRET ||
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    "lovique-local-atelier-signing-key-change-in-prod"
  );
}

export function signToken(value: string): string {
  const sig = crypto
    .createHmac("sha256", getSigningSecret())
    .update(value)
    .digest("base64url");
  return `${value}.${sig}`;
}

export function verifySignedToken(token?: string | null): string | null {
  if (!token) return null;
  const idx = token.lastIndexOf(".");
  if (idx <= 0) return null;
  const value = token.slice(0, idx);
  const sig = token.slice(idx + 1);
  const expected = crypto
    .createHmac("sha256", getSigningSecret())
    .update(value)
    .digest("base64url");

  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return null;
  if (!crypto.timingSafeEqual(a, b)) return null;
  return value;
}

export async function getCreatorIdFromCookies(): Promise<string | null> {
  const store = await cookies();
  const raw = store.get(CREATOR_COOKIE)?.value;
  return verifySignedToken(raw);
}

export async function getOrCreateCreatorId(): Promise<{ creatorId: string; isNew: boolean; cookieValue: string }> {
  const existing = await getCreatorIdFromCookies();
  if (existing) {
    return { creatorId: existing, isNew: false, cookieValue: signToken(existing) };
  }
  const fresh = `cr_${nanoid(16)}`;
  return { creatorId: fresh, isNew: true, cookieValue: signToken(fresh) };
}

export function getCreatorCookieOptions() {
  return {
    name: CREATOR_COOKIE,
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 180, // 180 days
  };
}

export function getUnlockCookieName(slug: string): string {
  const safeSlug = slug.replace(/[^a-zA-Z0-9_-]/g, "");
  return `${UNLOCK_COOKIE_PREFIX}${safeSlug}`;
}

export async function hasGiftUnlockCookie(slug: string): Promise<boolean> {
  const store = await cookies();
  const raw = store.get(getUnlockCookieName(slug))?.value;
  const verified = verifySignedToken(raw);
  return verified === slug;
}

export function hashSecret(secret: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(secret, salt, 32).toString("hex");
  return `${salt}:${derived}`;
}

export function verifySecret(secret: string, storedHash?: string): boolean {
  if (!storedHash || !storedHash.includes(":")) return false;
  const [salt, keyHex] = storedHash.split(":");
  if (!salt || !keyHex) return false;
  const derived = crypto.scryptSync(secret, salt, 32);
  const expected = Buffer.from(keyHex, "hex");
  if (derived.length !== expected.length) return false;
  return crypto.timingSafeEqual(derived, expected);
}

export function isGiftExpired(gift: Pick<GiftProject, "privacy">): boolean {
  if (!gift.privacy.expiresAt) return false;
  const exp = new Date(gift.privacy.expiresAt).getTime();
  if (Number.isNaN(exp)) return false;
  return Date.now() > exp;
}

/** Strips sensitive creator & password fields before sending to recipient views. */
export function toPublicGiftPayload(gift: GiftProject): PublicGiftPayload {
  return {
    id: gift.id,
    slug: gift.slug,
    status: gift.status,
    occasion: gift.occasion,
    customOccasion: gift.customOccasion,
    relationship: gift.relationship,
    recipient: gift.recipient,
    theme: gift.theme,
    bouquet: gift.bouquet,
    gallery: gift.gallery,
    letter: gift.letter,
    giftBoxes: gift.giftBoxes,
    timeline: gift.timeline,
    audio: gift.audio,
    surprises: gift.surprises,
    delights: gift.delights,
    sectionOrder: gift.sectionOrder,
    openingStyle: gift.openingStyle,
    publishedAt: gift.publishedAt,
    expiresAt: gift.privacy.expiresAt ?? null,
  };
}

export function toGiftSummary(gift: GiftProject): GiftSummary {
  return {
    id: gift.id,
    slug: gift.slug,
    status: gift.status,
    occasion: gift.occasion,
    customOccasion: gift.customOccasion,
    relationship: gift.relationship,
    recipientName: gift.recipient.name || "Untitled Recipient",
    senderName: gift.recipient.senderName || "You",
    themePreset: gift.theme.preset,
    passwordProtected: Boolean(gift.privacy.passwordProtected && gift.privacy.passwordHash),
    recipientNameLock: Boolean(gift.privacy.recipientNameLock),
    expiresAt: gift.privacy.expiresAt ?? null,
    photoCount: gift.gallery.photos.length,
    boxCount: gift.giftBoxes.length,
    createdAt: gift.createdAt,
    updatedAt: gift.updatedAt,
    publishedAt: gift.publishedAt ?? null,
  };
}
