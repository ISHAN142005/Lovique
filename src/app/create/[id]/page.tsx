import React from "react";
import { GiftStudioClient } from "@/components/studio/GiftStudioClient";

export const metadata = {
  title: "Edit Gift",
};

export default async function EditGiftPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <GiftStudioClient initialGiftId={id} />;
}
