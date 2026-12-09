import { NextResponse } from "next/server";
import { getGiftRepository } from "@/lib/storage/giftRepository";
import {
  getUnlockCookieName,
  isGiftExpired,
  signToken,
  toPublicGiftPayload,
  verifySecret,
} from "@/lib/server/security";

export async function POST(
  request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const repo = getGiftRepository();
  const gift = await repo.getGiftBySlug(slug);

  if (!gift || gift.status !== "published") {
    return NextResponse.json({ error: "Gift not found." }, { status: 404 });
  }

  if (isGiftExpired(gift)) {
    return NextResponse.json({ error: "This gift link has expired." }, { status: 410 });
  }

  const body = (await request.json().catch(() => ({}))) as {
    password?: string;
    recipientName?: string;
  };

  // Verify Recipient Name Lock (case-insensitive first name or full name or nickname match)
  if (gift.privacy.recipientNameLock) {
    const provided = (body.recipientName || "").trim().toLowerCase();
    const expectedFull = (gift.recipient.name || "").trim().toLowerCase();
    const expectedFirst = expectedFull.split(/\s+/)[0] || "";
    const expectedNick = (gift.recipient.nickname || "").trim().toLowerCase();

    const matched =
      Boolean(provided) &&
      (provided === expectedFull ||
        (expectedFirst && provided === expectedFirst) ||
        (expectedNick && provided === expectedNick));

    if (!matched) {
      return NextResponse.json(
        { error: "That name didn't match the recipient on this keepsake." },
        { status: 403 }
      );
    }
  }

  // Verify Password Lock
  if (gift.privacy.passwordProtected && gift.privacy.passwordHash) {
    const ok = verifySecret((body.password || "").trim(), gift.privacy.passwordHash);
    if (!ok) {
      return NextResponse.json(
        { error: "The secret passphrase didn't match. Please try again." },
        { status: 403 }
      );
    }
  }

  const res = NextResponse.json({ gift: toPublicGiftPayload(gift) });
  res.cookies.set(getUnlockCookieName(slug), signToken(slug), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
  return res;
}
