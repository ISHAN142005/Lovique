"use client";

import React, { useState } from "react";
import { nanoid } from "nanoid";
import { ArrowDown, ArrowUp, Plus, Trash2, Upload } from "lucide-react";
import { BOX_COLORS, GiftBoxesExperience } from "@/components/boxes/GiftBoxesExperience";
import { RIBBON_STYLES } from "@/components/bouquet/BouquetCanvas";
import { Button } from "@/components/ui/Primitives";
import { uploadPrivateMedia, validateImageFile } from "@/lib/mediaValidation";
import type {
  GiftBoxColorId,
  GiftBoxItem,
  GiftBoxRevealType,
  GiftProject,
  RibbonColorId,
} from "@/types/gift";

const REVEAL_TYPES: { id: GiftBoxRevealType; label: string }[] = [
  { id: "compliment", label: "Compliment" },
  { id: "letter", label: "Mini Letter" },
  { id: "photo", label: "Photograph" },
  { id: "memory", label: "Memory" },
  { id: "surprise-message", label: "Surprise Message" },
  { id: "bouquet-note", label: "Bouquet Note" },
  { id: "secret-message", label: "Secret Message" },
  { id: "custom", label: "Custom Surprise" },
];

export function GiftBoxesEditor({
  gift,
  onChange,
}: {
  gift: GiftProject;
  onChange: (updater: (prev: GiftProject) => GiftProject) => void;
}) {
  const [previewMode, setPreviewMode] = useState(false);

  const addBox = () => {
    const newBox: GiftBoxItem = {
      id: `box_${nanoid(6)}`,
      title: `Surprise #${gift.giftBoxes.length + 1}`,
      revealType: "surprise-message",
      boxColor: "blush",
      ribbonColor: "rosewood-satin",
      contentHeading: "A little something hidden for you",
      contentBody: "Write your sweet note, voucher, compliment, or secret memory here.",
      order: gift.giftBoxes.length,
    };
    onChange((prev) => ({ ...prev, giftBoxes: [...prev.giftBoxes, newBox] }));
  };

  const updateBox = (id: string, patch: Partial<GiftBoxItem>) => {
    onChange((prev) => ({
      ...prev,
      giftBoxes: prev.giftBoxes.map((b) => (b.id === id ? { ...b, ...patch } : b)),
    }));
  };

  const removeBox = (id: string) => {
    onChange((prev) => ({
      ...prev,
      giftBoxes: prev.giftBoxes.filter((b) => b.id !== id).map((b, i) => ({ ...b, order: i })),
    }));
  };

  const moveBox = (idx: number, delta: -1 | 1) => {
    const target = idx + delta;
    if (target < 0 || target >= gift.giftBoxes.length) return;
    onChange((prev) => {
      const next = [...prev.giftBoxes];
      const [item] = next.splice(idx, 1);
      next.splice(target, 0, item);
      return { ...prev, giftBoxes: next.map((b, i) => ({ ...b, order: i })) };
    });
  };

  const attachPhoto = async (boxId: string, file?: File) => {
    if (!file) return;
    const check = validateImageFile(file);
    if (!check.valid) return;
    const uploaded = await uploadPrivateMedia(file, gift.id, "image", file.name);
    updateBox(boxId, { photoUrl: uploaded.url });
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-editorial text-xl font-medium text-[#49343E]">
            Interactive Wrapped Gift Boxes
          </h3>
          <p className="text-xs sm:text-sm text-[#7B616E]">
            Pack clickable satin-wrapped boxes that untie with confetti petals to reveal special messages or photos.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => setPreviewMode((p) => !p)}>
            {previewMode ? "Edit Boxes" : "Test Unwrapping"}
          </Button>
          <Button variant="primary" size="sm" onClick={addBox}>
            <Plus className="h-3.5 w-3.5" /> Add Gift Box
          </Button>
        </div>
      </div>

      {previewMode ? (
        <div className="rounded-3xl border border-[#F0D7E1] bg-[#FFF9F4] p-6">
          <GiftBoxesExperience boxes={gift.giftBoxes} />
        </div>
      ) : gift.giftBoxes.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-[#E5C5D4] bg-[#FFF9F4] p-8 text-center text-sm text-[#7B616E]">
          No gift boxes yet. Click &ldquo;Add Gift Box&rdquo; to wrap your first surprise!
        </div>
      ) : (
        <div className="space-y-4">
          {gift.giftBoxes.map((box, idx) => (
            <div
              key={box.id}
              className="rounded-3xl border border-[#F0D7E1] bg-white p-5 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A34F72]">
                  Gift Box {idx + 1}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => moveBox(idx, -1)}
                    aria-label="Move box up"
                    className="rounded-full border border-[#EED2DE] p-1.5 text-[#63364B] disabled:opacity-35 cursor-pointer"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === gift.giftBoxes.length - 1}
                    onClick={() => moveBox(idx, 1)}
                    aria-label="Move box down"
                    className="rounded-full border border-[#EED2DE] p-1.5 text-[#63364B] disabled:opacity-35 cursor-pointer"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => removeBox(box.id)}
                    aria-label="Delete box"
                    className="rounded-full border border-[#F0D7E1] p-1.5 text-[#A34F72] hover:bg-[#FCE8EF] cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <input
                  type="text"
                  value={box.title}
                  onChange={(e) => updateBox(box.id, { title: e.target.value })}
                  placeholder="Box label on outside..."
                  className="rounded-xl border border-[#EED2DE] bg-[#FFF9F4] px-3 py-2 text-xs sm:text-sm text-[#49343E]"
                />
                <select
                  value={box.revealType}
                  onChange={(e) => updateBox(box.id, { revealType: e.target.value as GiftBoxRevealType })}
                  className="rounded-xl border border-[#EED2DE] bg-[#FFF9F4] px-3 py-2 text-xs sm:text-sm text-[#49343E]"
                >
                  {REVEAL_TYPES.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.label}
                    </option>
                  ))}
                </select>
                <select
                  value={box.boxColor}
                  onChange={(e) => updateBox(box.id, { boxColor: e.target.value as GiftBoxColorId })}
                  className="rounded-xl border border-[#EED2DE] bg-[#FFF9F4] px-3 py-2 text-xs sm:text-sm text-[#49343E]"
                >
                  {(Object.entries(BOX_COLORS) as [GiftBoxColorId, (typeof BOX_COLORS)[GiftBoxColorId]][]).map(
                    ([id, c]) => (
                      <option key={id} value={id}>
                        Box: {c.name}
                      </option>
                    )
                  )}
                </select>
                <select
                  value={box.ribbonColor}
                  onChange={(e) => updateBox(box.id, { ribbonColor: e.target.value as RibbonColorId })}
                  className="rounded-xl border border-[#EED2DE] bg-[#FFF9F4] px-3 py-2 text-xs sm:text-sm text-[#49343E]"
                >
                  {(Object.entries(RIBBON_STYLES) as [RibbonColorId, (typeof RIBBON_STYLES)[RibbonColorId]][]).map(
                    ([id, r]) => (
                      <option key={id} value={id}>
                        Ribbon: {r.name}
                      </option>
                    )
                  )}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  value={box.contentHeading}
                  onChange={(e) => updateBox(box.id, { contentHeading: e.target.value })}
                  placeholder="Reveal headline..."
                  className="rounded-xl border border-[#EED2DE] bg-[#FFF9F4] px-3 py-2 text-xs sm:text-sm text-[#49343E]"
                />
                <label className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-dashed border-[#DFB3C7] bg-[#FFF9F4] px-3 py-2 text-xs text-[#63364B] hover:bg-[#FCE8EF]/60 cursor-pointer">
                  <Upload className="h-3.5 w-3.5" />
                  {box.photoUrl ? "Replace attached photo" : "Attach optional photo"}
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      attachPhoto(box.id, e.target.files?.[0]);
                      e.target.value = "";
                    }}
                  />
                </label>
              </div>

              <textarea
                rows={2}
                value={box.contentBody}
                onChange={(e) => updateBox(box.id, { contentBody: e.target.value })}
                placeholder="Hidden message revealed when the ribbon is untied..."
                className="w-full rounded-xl border border-[#EED2DE] bg-[#FFF9F4] px-3.5 py-2 text-xs sm:text-sm text-[#49343E]"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
