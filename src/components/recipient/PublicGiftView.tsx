"use client";

import React, { useState } from "react";
import { RecipientExperience } from "@/components/recipient/RecipientExperience";
import { GiftLockScreen } from "@/components/recipient/GiftErrorStates";
import type { PublicGiftPayload } from "@/types/gift";

interface PublicGiftViewProps {
  slug: string;
  initialGift?: PublicGiftPayload;
  lockedInfo?: {
    requiresPassword: boolean;
    requiresName: boolean;
    nameHint?: string;
  };
}

export function PublicGiftView({
  slug,
  initialGift,
  lockedInfo,
}: PublicGiftViewProps) {
  const [unlockedGift, setUnlockedGift] = useState<PublicGiftPayload | undefined>(initialGift);

  if (!unlockedGift && lockedInfo) {
    return (
      <GiftLockScreen
        slug={slug}
        requiresPassword={lockedInfo.requiresPassword}
        requiresName={lockedInfo.requiresName}
        nameHint={lockedInfo.nameHint}
        onUnlocked={(payload) => setUnlockedGift(payload as PublicGiftPayload)}
      />
    );
  }

  if (!unlockedGift) return null;

  return <RecipientExperience gift={unlockedGift} />;
}
