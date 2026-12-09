"use client";

import React, { useState } from "react";
import { Monitor, Smartphone, X } from "lucide-react";
import { resolveTheme } from "@/lib/themes";
import { cn } from "@/lib/utils";
import type { GiftProject } from "@/types/gift";

interface StudioPreviewModalProps {
  gift: GiftProject;
  open: boolean;
  onClose: () => void;
  /** Optional full recipient renderer injected in Phase 5. */
  renderExperience?: (gift: GiftProject) => React.ReactNode;
}

export function StudioPreviewModal({
  gift,
  open,
  onClose,
  renderExperience,
}: StudioPreviewModalProps) {
  const [viewport, setViewport] = useState<"mobile" | "desktop">("mobile");

  if (!open) return null;

  const resolved = resolveTheme(gift.theme);

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-[#301925]/75 backdrop-blur-sm p-3 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-label="Live gift preview"
    >
      {/* Preview Toolbar */}
      <div className="mx-auto mb-3 flex w-full max-w-6xl items-center justify-between rounded-full border border-[#F0D7E1]/30 bg-[#FFF9F4] px-4 py-2 shadow-lovique">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#C45B85]" />
          <span className="text-xs font-medium text-[#49343E]">
            Recipient Preview · {gift.recipient.name || "Untitled Gift"}
          </span>
        </div>

        <div className="flex items-center gap-1.5 rounded-full bg-[#FCE8EF] p-1">
          <button
            type="button"
            onClick={() => setViewport("mobile")}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-colors cursor-pointer",
              viewport === "mobile"
                ? "bg-[#63364B] text-[#FFF9F4]"
                : "text-[#63364B] hover:bg-white/60"
            )}
          >
            <Smartphone className="h-3.5 w-3.5" /> Mobile
          </button>
          <button
            type="button"
            onClick={() => setViewport("desktop")}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-colors cursor-pointer",
              viewport === "desktop"
                ? "bg-[#63364B] text-[#FFF9F4]"
                : "text-[#63364B] hover:bg-white/60"
            )}
          >
            <Monitor className="h-3.5 w-3.5" /> Desktop
          </button>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close preview"
          className="inline-flex items-center gap-1 rounded-full border border-[#EED2DE] bg-white px-3 py-1 text-xs font-medium text-[#63364B] hover:bg-[#FCE8EF] cursor-pointer"
        >
          <X className="h-3.5 w-3.5" /> Close
        </button>
      </div>

      {/* Viewport Frame */}
      <div className="flex-1 flex items-center justify-center overflow-hidden">
        <div
          className={cn(
            "h-full overflow-y-auto rounded-[32px] border-4 border-[#63364B] shadow-2xl transition-all duration-300",
            viewport === "mobile" ? "w-full max-w-[400px]" : "w-full max-w-5xl"
          )}
          style={{
            backgroundColor: resolved.resolvedColors.background,
            color: resolved.resolvedColors.text,
          }}
        >
          {renderExperience ? (
            renderExperience(gift)
          ) : (
            <div className="p-8 text-center space-y-6">
              <p className="text-[11px] uppercase tracking-[0.22em]" style={{ color: resolved.resolvedColors.accentDeep }}>
                {resolved.name} · Preview
              </p>
              <h2 className="font-editorial text-3xl">
                Hey, {gift.recipient.nickname || gift.recipient.name || "Someone Special"}...
              </h2>
              <p className="text-sm opacity-80 max-w-md mx-auto">
                {gift.recipient.greeting}
              </p>
              <div
                className="mx-auto max-w-sm rounded-3xl border p-5 text-left text-xs space-y-2"
                style={{
                  backgroundColor: resolved.resolvedColors.surface,
                  borderColor: resolved.resolvedColors.border,
                }}
              >
                <p className="font-semibold uppercase tracking-wider opacity-75">
                  Included Chapters ({gift.sectionOrder.length})
                </p>
                <p>Bouquet: {gift.bouquet.enabled ? "Included" : "Hidden"}</p>
                <p>Photos: {gift.gallery.photos.length} uploaded</p>
                <p>Letter: {gift.letter.enabled ? "Included" : "Hidden"}</p>
                <p>Gift Boxes: {gift.giftBoxes.length}</p>
                <p>Timeline Memories: {gift.timeline.length}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
