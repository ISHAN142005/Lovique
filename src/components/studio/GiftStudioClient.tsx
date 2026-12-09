"use client";

import React from "react";
import { GiftStudioShell } from "@/components/studio/GiftStudioShell";
import { BouquetStudioEditor } from "@/components/studio/BouquetStudioEditor";
import { PhotoGalleryEditor } from "@/components/studio/PhotoGalleryEditor";
import { LetterStudioEditor } from "@/components/studio/LetterStudioEditor";
import { GiftBoxesEditor } from "@/components/studio/GiftBoxesEditor";
import { MemoryTimelineEditor } from "@/components/studio/MemoryTimelineEditor";
import { AudioStudioEditor } from "@/components/studio/AudioStudioEditor";
import { SurprisesAndDelightsEditor } from "@/components/studio/SurprisesAndDelightsEditor";
import { RecipientExperience } from "@/components/recipient/RecipientExperience";

export function GiftStudioClient({
  initialGiftId,
  initialPreset,
}: {
  initialGiftId?: string;
  initialPreset?: string;
}) {
  return (
    <GiftStudioShell
      initialGiftId={initialGiftId}
      initialPreset={initialPreset}
      renderers={{
        bouquet: ({ gift, onChange }) => <BouquetStudioEditor gift={gift} onChange={onChange} />,
        photos: ({ gift, onChange }) => <PhotoGalleryEditor gift={gift} onChange={onChange} />,
        letter: ({ gift, onChange }) => <LetterStudioEditor gift={gift} onChange={onChange} />,
        giftBoxes: ({ gift, onChange }) => <GiftBoxesEditor gift={gift} onChange={onChange} />,
        timeline: ({ gift, onChange }) => <MemoryTimelineEditor gift={gift} onChange={onChange} />,
        audio: ({ gift, onChange }) => <AudioStudioEditor gift={gift} onChange={onChange} />,
        surprises: ({ gift, onChange }) => (
          <SurprisesAndDelightsEditor gift={gift} onChange={onChange} />
        ),
        previewExperience: (gift) => <RecipientExperience gift={gift} isPreview />,
      }}
    />
  );
}
