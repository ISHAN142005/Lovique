import React from "react";
import type { Metadata } from "next";
import { getGiftRepository } from "@/lib/storage/giftRepository";
import {
  hasGiftUnlockCookie,
  isGiftExpired,
  toPublicGiftPayload,
} from "@/lib/server/security";
import {
  GiftExpiredScreen,
  GiftNotFoundScreen,
} from "@/components/recipient/GiftErrorStates";
import { PublicGiftView } from "@/components/recipient/PublicGiftView";
import { BRAND_CONFIG } from "@/config/brand";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const repo = getGiftRepository();
  const gift = await repo.getGiftBySlug(slug);

  if (!gift || gift.status !== "published" || isGiftExpired(gift)) {
    return {
      title: `A Private Keepsake | ${BRAND_CONFIG.name}`,
      robots: { index: false, follow: false },
    };
  }

  const isLocked =
    Boolean(gift.privacy.passwordProtected && gift.privacy.passwordHash) ||
    Boolean(gift.privacy.recipientNameLock);

  // Respect recipient privacy: never leak locked names or private messages in link previews
  const title = isLocked
    ? `Someone Made A Private Surprise For You — ${BRAND_CONFIG.name}`
    : `A Little World Made For ${gift.recipient.name || "Someone Special"} — ${BRAND_CONFIG.name}`;

  const description = isLocked
    ? "Open your private LOVIQUE keepsake link to unlock the surprise waiting inside."
    : `${gift.recipient.senderName || "Someone special"} crafted a personalized bouquet, letter, and interactive surprise for you on LOVIQUE.`;

  return {
    title,
    description,
    robots: gift.privacy.hideFromSearchEngines ? { index: false, follow: false } : undefined,
    openGraph: {
      title,
      description,
      siteName: BRAND_CONFIG.name,
      type: "website",
    },
  };
}

export default async function ShareableGiftPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const repo = getGiftRepository();
  const gift = await repo.getGiftBySlug(slug);

  if (!gift || gift.status !== "published") {
    return <GiftNotFoundScreen />;
  }

  if (isGiftExpired(gift)) {
    const isLocked = Boolean(gift.privacy.passwordProtected || gift.privacy.recipientNameLock);
    return <GiftExpiredScreen recipientName={isLocked ? undefined : gift.recipient.name} />;
  }

  const requiresPassword = Boolean(gift.privacy.passwordProtected && gift.privacy.passwordHash);
  const requiresName = Boolean(gift.privacy.recipientNameLock);
  const isLocked = requiresPassword || requiresName;

  if (isLocked) {
    const alreadyUnlocked = await hasGiftUnlockCookie(slug);
    if (!alreadyUnlocked) {
      return (
        <PublicGiftView
          slug={slug}
          lockedInfo={{
            requiresPassword,
            requiresName,
            nameHint: gift.privacy.recipientNameHint,
          }}
        />
      );
    }
  }

  return <PublicGiftView slug={slug} initialGift={toPublicGiftPayload(gift)} />;
}
