import React from "react";
import { GiftStudioClient } from "@/components/studio/GiftStudioClient";

export const metadata = {
  title: "Gift Creation Studio",
  description: "Craft a bespoke digital bouquet, wax-sealed letter, photo memories, and interactive surprises with LOVIQUE.",
};

export default async function CreateGiftPage({
  searchParams,
}: {
  searchParams: Promise<{ preset?: string }>;
}) {
  const params = await searchParams;
  return <GiftStudioClient initialPreset={params.preset} />;
}
