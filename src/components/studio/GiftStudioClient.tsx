"use client";

import React from "react";
import { GiftStudioShell } from "@/components/studio/GiftStudioShell";
import { BouquetStudioEditor } from "@/components/studio/BouquetStudioEditor";
import { PhotoGalleryEditor } from "@/components/studio/PhotoGalleryEditor";
import { LetterStudioEditor } from "@/components/studio/LetterStudioEditor";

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
      }}
    />
  );
}
