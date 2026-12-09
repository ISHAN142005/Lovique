"use client";

import React from "react";
import { GiftStudioShell } from "@/components/studio/GiftStudioShell";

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
    />
  );
}
