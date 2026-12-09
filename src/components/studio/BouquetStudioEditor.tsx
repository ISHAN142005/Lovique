"use client";

import React, { useState } from "react";
import { Minus, Plus, RotateCcw, Sparkles } from "lucide-react";
import {
  BOUQUET_BACKGROUNDS,
  BouquetCanvas,
  FLOWER_CATALOG,
  FOLIAGE_STYLES,
  RIBBON_STYLES,
  WRAPPING_STYLES,
} from "@/components/bouquet/BouquetCanvas";
import { Button } from "@/components/ui/Primitives";
import { cn } from "@/lib/utils";
import type {
  BouquetBackgroundId,
  BouquetConfig,
  FlowerType,
  FoliageId,
  GiftProject,
  RibbonColorId,
  WrappingPaperId,
} from "@/types/gift";

interface BouquetStudioEditorProps {
  gift: GiftProject;
  onChange: (updater: (prev: GiftProject) => GiftProject) => void;
}

export function BouquetStudioEditor({ gift, onChange }: BouquetStudioEditorProps) {
  const [category, setCategory] = useState<"all" | "roses" | "tulips-lilies" | "meadow" | "accents">("all");
  const [revealKey, setRevealKey] = useState(0);

  const bouquet = gift.bouquet;
  const totalStems = bouquet.flowers.reduce((sum, f) => sum + f.count, 0);

  const updateBouquet = (updater: (prev: BouquetConfig) => BouquetConfig) => {
    onChange((prev) => ({
      ...prev,
      bouquet: updater(prev.bouquet),
    }));
  };

  const getCount = (type: FlowerType) =>
    bouquet.flowers.find((f) => f.type === type)?.count ?? 0;

  const adjustFlower = (type: FlowerType, delta: number) => {
    updateBouquet((prev) => {
      const existing = prev.flowers.find((f) => f.type === type);
      if (!existing && delta > 0) {
        return {
          ...prev,
          flowers: [...prev.flowers, { id: `fl-${type}`, type, count: 1 }],
        };
      }
      if (!existing) return prev;
      const nextCount = Math.max(0, Math.min(8, existing.count + delta));
      const updated =
        nextCount === 0
          ? prev.flowers.filter((f) => f.type !== type)
          : prev.flowers.map((f) => (f.type === type ? { ...f, count: nextCount } : f));
      return { ...prev, flowers: updated };
    });
  };

  const filteredFlowers =
    category === "all"
      ? FLOWER_CATALOG
      : FLOWER_CATALOG.filter((f) => f.category === category);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-editorial text-xl font-medium text-[#49343E]">
            Virtual Bouquet Studio
          </h3>
          <p className="text-xs sm:text-sm text-[#7B616E]">
            Compose your own arrangement stem-by-stem—choose flowers, foliage, silk wrap, satin ribbon, and a gift card.
          </p>
        </div>
        <label className="inline-flex items-center gap-2 rounded-full border border-[#EED2DE] bg-[#FFF9F4] px-3.5 py-1.5 text-xs font-medium text-[#63364B] cursor-pointer">
          <input
            type="checkbox"
            checked={bouquet.enabled}
            onChange={(e) => updateBouquet((b) => ({ ...b, enabled: e.target.checked }))}
            className="accent-[#63364B]"
          />
          Include Bouquet
        </label>
      </div>

      {!bouquet.enabled ? (
        <div className="rounded-3xl border border-dashed border-[#E5C5D4] bg-[#FFF9F4] p-8 text-center text-sm text-[#7B616E]">
          The Virtual Bouquet section is currently hidden. Toggle &ldquo;Include Bouquet&rdquo; above to arrange blooms.
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Sticky Live Bouquet Preview */}
          <div className="lg:col-span-5 space-y-3 lg:sticky lg:top-36">
            <BouquetCanvas bouquet={bouquet} animateReveal revealKey={revealKey} />
            <div className="flex items-center justify-between px-1">
              <span className="text-xs text-[#7B616E]">
                <strong className="text-[#49343E]">{totalStems}</strong> stems arranged ·{" "}
                <span className="capitalize">{bouquet.size}</span> silhouette
              </span>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setRevealKey((k) => k + 1)}
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Replay Bloom
              </Button>
            </div>
          </div>

          {/* Right Customization Controls */}
          <div className="lg:col-span-7 space-y-6">
            {/* Bouquet Size */}
            <div className="rounded-3xl border border-[#F0D7E1] bg-[#FFF9F4]/60 p-4 space-y-2.5">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A34F72]">
                Bouquet Size
              </span>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { id: "petite", label: "Petite", sub: "Up to 8 stems" },
                    { id: "classic", label: "Classic", sub: "Up to 13 stems" },
                    { id: "lush", label: "Lush Atelier", sub: "Up to 18 stems" },
                  ] as const
                ).map((sz) => (
                  <button
                    key={sz.id}
                    type="button"
                    onClick={() => updateBouquet((b) => ({ ...b, size: sz.id }))}
                    className={cn(
                      "rounded-2xl border p-3 text-left transition-all cursor-pointer",
                      bouquet.size === sz.id
                        ? "bg-[#63364B] text-[#FFF9F4] border-[#63364B]"
                        : "bg-white text-[#49343E] border-[#F0D7E1] hover:border-[#DFB3C7]"
                    )}
                  >
                    <p className="text-xs font-semibold">{sz.label}</p>
                    <p
                      className={cn(
                        "text-[11px]",
                        bouquet.size === sz.id ? "text-[#F5C6D8]" : "text-[#7B616E]"
                      )}
                    >
                      {sz.sub}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            {/* Flower Stem Picker */}
            <div className="rounded-3xl border border-[#F0D7E1] bg-white p-4 space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A34F72]">
                  Select Flowers
                </span>
                <div className="flex flex-wrap gap-1">
                  {(
                    [
                      { id: "all", label: "All" },
                      { id: "roses", label: "Roses" },
                      { id: "tulips-lilies", label: "Tulips & Orchids" },
                      { id: "meadow", label: "Meadow" },
                      { id: "accents", label: "Blossoms" },
                    ] as const
                  ).map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setCategory(cat.id)}
                      className={cn(
                        "rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer",
                        category === cat.id
                          ? "bg-[#FCE8EF] text-[#63364B]"
                          : "text-[#7B616E] hover:bg-[#FFF9F4]"
                      )}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[290px] overflow-y-auto pr-1">
                {filteredFlowers.map((fl) => {
                  const count = getCount(fl.type);
                  return (
                    <div
                      key={fl.type}
                      className={cn(
                        "flex items-center justify-between gap-2 rounded-2xl border px-3 py-2.5 transition-colors",
                        count > 0
                          ? "border-[#DFB4C7] bg-[#FCE8EF]/35"
                          : "border-[#F0D7E1] bg-[#FFF9F4]/50"
                      )}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className="h-5 w-5 shrink-0 rounded-full border border-[#E5C9D4] shadow-2xs"
                          style={{ backgroundColor: fl.swatch }}
                        />
                        <div className="min-w-0">
                          <p className="text-xs font-medium text-[#49343E] truncate">{fl.name}</p>
                          <p className="text-[10px] text-[#7B616E] truncate">{fl.meaning}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => adjustFlower(fl.type, -1)}
                          disabled={count === 0}
                          aria-label={`Remove ${fl.name}`}
                          className="flex h-6 w-6 items-center justify-center rounded-full border border-[#EED2DE] bg-white text-[#63364B] hover:bg-[#FCE8EF] disabled:opacity-35 cursor-pointer"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-4 text-center text-xs font-semibold text-[#49343E]">
                          {count}
                        </span>
                        <button
                          type="button"
                          onClick={() => adjustFlower(fl.type, 1)}
                          aria-label={`Add ${fl.name}`}
                          className="flex h-6 w-6 items-center justify-center rounded-full border border-[#63364B] bg-[#63364B] text-[#FFF9F4] hover:bg-[#7D455F] cursor-pointer"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Wrapping Paper, Ribbon, Foliage, Background */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-3xl border border-[#F0D7E1] bg-white p-4 space-y-2.5">
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A34F72]">
                  Wrapping Paper
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {(Object.entries(WRAPPING_STYLES) as [WrappingPaperId, (typeof WRAPPING_STYLES)[WrappingPaperId]][]).map(
                    ([id, style]) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => updateBouquet((b) => ({ ...b, wrapping: id }))}
                        className={cn(
                          "flex items-center gap-2 rounded-xl border px-2.5 py-2 text-left text-[11px] leading-tight transition-all cursor-pointer",
                          bouquet.wrapping === id
                            ? "border-[#A34F72] bg-[#FCE8EF]/60 font-medium text-[#49343E]"
                            : "border-[#F0D7E1] bg-[#FFF9F4] text-[#7B616E]"
                        )}
                      >
                        <span
                          className="h-3.5 w-3.5 shrink-0 rounded-full border border-black/10"
                          style={{ backgroundColor: style.front }}
                        />
                        <span>{style.name}</span>
                      </button>
                    )
                  )}
                </div>
              </div>

              <div className="rounded-3xl border border-[#F0D7E1] bg-white p-4 space-y-2.5">
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A34F72]">
                  Satin Ribbon
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {(Object.entries(RIBBON_STYLES) as [RibbonColorId, (typeof RIBBON_STYLES)[RibbonColorId]][]).map(
                    ([id, style]) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => updateBouquet((b) => ({ ...b, ribbon: id }))}
                        className={cn(
                          "flex items-center gap-2 rounded-xl border px-2.5 py-2 text-left text-[11px] leading-tight transition-all cursor-pointer",
                          bouquet.ribbon === id
                            ? "border-[#A34F72] bg-[#FCE8EF]/60 font-medium text-[#49343E]"
                            : "border-[#F0D7E1] bg-[#FFF9F4] text-[#7B616E]"
                        )}
                      >
                        <span
                          className="h-3.5 w-3.5 shrink-0 rounded-full border border-black/10"
                          style={{ backgroundColor: style.fill }}
                        />
                        <span>{style.name}</span>
                      </button>
                    )
                  )}
                </div>
              </div>

              <div className="rounded-3xl border border-[#F0D7E1] bg-white p-4 space-y-2.5">
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A34F72]">
                  Decorative Leaves
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {(Object.entries(FOLIAGE_STYLES) as [FoliageId, (typeof FOLIAGE_STYLES)[FoliageId]][]).map(
                    ([id, style]) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => updateBouquet((b) => ({ ...b, foliage: id }))}
                        className={cn(
                          "rounded-full border px-3 py-1 text-xs transition-all cursor-pointer",
                          bouquet.foliage === id
                            ? "bg-[#63364B] text-[#FFF9F4] border-[#63364B]"
                            : "bg-[#FFF9F4] text-[#63364B] border-[#EED2DE]"
                        )}
                      >
                        {style.name}
                      </button>
                    )
                  )}
                </div>
              </div>

              <div className="rounded-3xl border border-[#F0D7E1] bg-white p-4 space-y-2.5">
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A34F72]">
                  Backdrop Aura
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {(
                    Object.entries(BOUQUET_BACKGROUNDS) as [
                      BouquetBackgroundId,
                      (typeof BOUQUET_BACKGROUNDS)[BouquetBackgroundId]
                    ][]
                  ).map(([id, style]) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => updateBouquet((b) => ({ ...b, background: id }))}
                      className={cn(
                        "rounded-full border px-3 py-1 text-xs transition-all cursor-pointer",
                        bouquet.background === id
                          ? "bg-[#63364B] text-[#FFF9F4] border-[#63364B]"
                          : "bg-[#FFF9F4] text-[#63364B] border-[#EED2DE]"
                      )}
                    >
                      {style.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Bouquet Gift Card Note */}
            <div className="rounded-3xl border border-[#F0D7E1] bg-white p-4 space-y-3">
              <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#A34F72]">
                <Sparkles className="h-3.5 w-3.5" /> Personalized Bouquet Card
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <input
                  type="text"
                  value={bouquet.cardMessage}
                  onChange={(e) => updateBouquet((b) => ({ ...b, cardMessage: e.target.value }))}
                  placeholder="Short bouquet card message..."
                  className="sm:col-span-2 rounded-2xl border border-[#EED2DE] bg-[#FFF9F4] px-3.5 py-2 text-xs sm:text-sm text-[#49343E] focus:border-[#A34F72] focus:outline-none"
                />
                <input
                  type="text"
                  value={bouquet.cardSignature}
                  onChange={(e) => updateBouquet((b) => ({ ...b, cardSignature: e.target.value }))}
                  placeholder="Card signature"
                  className="rounded-2xl border border-[#EED2DE] bg-[#FFF9F4] px-3.5 py-2 text-xs sm:text-sm text-[#49343E] focus:border-[#A34F72] focus:outline-none"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
