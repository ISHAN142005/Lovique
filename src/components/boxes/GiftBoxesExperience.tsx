"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Gift, Sparkles, Volume2 } from "lucide-react";
import { RIBBON_STYLES } from "@/components/bouquet/BouquetCanvas";
import { SatinBow } from "@/components/decorations/FloralElements";
import { cn } from "@/lib/utils";
import type { GiftBoxColorId, GiftBoxItem } from "@/types/gift";

export const BOX_COLORS: Record<
  GiftBoxColorId,
  { name: string; base: string; lid: string; border: string; text: string }
> = {
  blush: { name: "Blush Rose", base: "#FCE8EF", lid: "#F5C6D8", border: "#E5B2C8", text: "#63364B" },
  rosewood: { name: "Rosewood", base: "#B86084", lid: "#A34F72", border: "#873D5C", text: "#FFF9F4" },
  champagne: { name: "Champagne", base: "#FFF1E8", lid: "#E9D6C2", border: "#D7BEA4", text: "#5A3F32" },
  ivory: { name: "Warm Ivory", base: "#FFFDF9", lid: "#F8EFE6", border: "#E5D5C3", text: "#49343E" },
  lavender: { name: "Soft Lavender", base: "#F3ECFC", lid: "#E3D4F8", border: "#CBB5EA", text: "#553B6B" },
  berry: { name: "Deep Berry", base: "#6E3D54", lid: "#63364B", border: "#4E273A", text: "#FFF9F4" },
};

const CONFETTI_DOTS = [
  { x: -64, y: -58, color: "#F5C6D8", rot: -25 },
  { x: -32, y: -76, color: "#E9D6C2", rot: 18 },
  { x: 0, y: -84, color: "#C45B85", rot: 45 },
  { x: 34, y: -74, color: "#E9DDF8", rot: -40 },
  { x: 64, y: -54, color: "#F8C8DC", rot: 30 },
  { x: -46, y: -32, color: "#A34F72", rot: 15 },
  { x: 48, y: -30, color: "#E9D6C2", rot: -20 },
];

export function GiftBoxesExperience({ boxes }: { boxes: GiftBoxItem[] }) {
  const [openedIds, setOpenedIds] = useState<Record<string, boolean>>({});
  const sorted = [...boxes].sort((a, b) => a.order - b.order);

  if (sorted.length === 0) return null;

  const toggleBox = (id: string) => {
    setOpenedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {sorted.map((box) => {
        const isOpen = Boolean(openedIds[box.id]);
        const palette = BOX_COLORS[box.boxColor] ?? BOX_COLORS.blush;
        const ribbon = RIBBON_STYLES[box.ribbonColor] ?? RIBBON_STYLES["rosewood-satin"];

        return (
          <div key={box.id} className="relative">
            <AnimatePresence mode="wait">
              {!isOpen ? (
                <motion.button
                  key="wrapped"
                  type="button"
                  onClick={() => toggleBox(box.id)}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.04, y: -12 }}
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.35 }}
                  className="group relative w-full rounded-[28px] border p-6 pt-8 text-center shadow-lovique overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A34F72]"
                  style={{
                    backgroundColor: palette.base,
                    borderColor: palette.border,
                    color: palette.text,
                  }}
                >
                  {/* Vertical Satin Ribbon Band */}
                  <div
                    className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-5 opacity-85"
                    style={{ backgroundColor: ribbon.fill }}
                    aria-hidden="true"
                  />
                  {/* Horizontal Box Lid Seam */}
                  <div
                    className="pointer-events-none absolute inset-x-0 top-0 h-16 border-b"
                    style={{
                      backgroundColor: palette.lid,
                      borderColor: palette.border,
                    }}
                    aria-hidden="true"
                  />

                  <div className="relative z-10 flex flex-col items-center">
                    <motion.div
                      whileHover={{ rotate: [-3, 3, 0], scale: 1.07 }}
                      transition={{ duration: 0.4 }}
                    >
                      <SatinBow color={ribbon.stroke} accent={ribbon.fill} size={58} />
                    </motion.div>

                    <div className="mt-6 rounded-2xl bg-white/90 px-4 py-3 text-[#49343E] shadow-xs w-full">
                      <p className="text-[10px] uppercase tracking-[0.18em] text-[#A34F72]">
                        {box.revealType.replace("-", " ")}
                      </p>
                      <h4 className="mt-1 font-editorial text-lg font-medium">{box.title}</h4>
                      <span className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-[#A34F72]">
                        <Gift className="h-3.5 w-3.5" /> Tap ribbon to unwrap
                      </span>
                    </div>
                  </div>
                </motion.button>
              ) : (
                <motion.div
                  key="revealed"
                  initial={{ opacity: 0, y: 18, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="relative rounded-[28px] border border-[#EED2DE] bg-white p-6 shadow-lovique-lg min-h-[230px] flex flex-col justify-between"
                >
                  {/* Celebratory Petal Burst */}
                  <div className="pointer-events-none absolute left-1/2 top-12" aria-hidden="true">
                    {CONFETTI_DOTS.map((dot, idx) => (
                      <motion.span
                        key={idx}
                        initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
                        animate={{ x: dot.x, y: dot.y, scale: 1, rotate: dot.rot, opacity: 0 }}
                        transition={{ duration: 0.85, ease: "easeOut" }}
                        className="absolute h-2.5 w-2 rounded-full"
                        style={{ backgroundColor: dot.color }}
                      />
                    ))}
                  </div>

                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#FCE8EF] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#A34F72]">
                        <Sparkles className="h-3 w-3" /> Unwrapped · {box.title}
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleBox(box.id)}
                        className="text-[11px] text-[#7B616E] hover:text-[#63364B] underline cursor-pointer"
                      >
                        Re-wrap
                      </button>
                    </div>

                    {box.photoUrl && (
                      <div className="mt-4 overflow-hidden rounded-2xl aspect-[16/10] bg-[#FCE8EF]/40">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={box.photoUrl}
                          alt={box.contentHeading || box.title}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    )}

                    <h4 className="mt-4 font-editorial text-xl font-medium text-[#49343E]">
                      {box.contentHeading || box.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#7B616E] whitespace-pre-line">
                      {box.contentBody}
                    </p>

                    {box.audioUrl && (
                      <div className="mt-4 flex items-center gap-2 rounded-2xl bg-[#FFF9F4] p-2.5 border border-[#F0D7E1]">
                        <Volume2 className="h-4 w-4 text-[#A34F72] shrink-0" />
                        <audio controls src={box.audioUrl} className="w-full h-8" />
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

export function GiftBoxColorDot({ color }: { color: GiftBoxColorId }) {
  const pal = BOX_COLORS[color] ?? BOX_COLORS.blush;
  return (
    <span
      className={cn("inline-block h-3.5 w-3.5 rounded-full border")}
      style={{ backgroundColor: pal.lid, borderColor: pal.border }}
    />
  );
}
