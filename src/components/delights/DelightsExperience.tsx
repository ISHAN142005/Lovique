"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Cake, Gift, Heart, Sparkles } from "lucide-react";
import type { DelightsConfig } from "@/types/gift";
import { cn } from "@/lib/utils";

const PRALINES = [
  { name: "Rose Raspberry", color: "#C45B85", note: "Sweet, bright & unforgettable" },
  { name: "Champagne Truffle", color: "#D6B089", note: "A toast to your favorite moments" },
  { name: "Dark Berry Ganache", color: "#63364B", note: "Rich, warm & comforting" },
  { name: "Vanilla Pearl", color: "#F6E7D7", note: "Soft, gentle & pure" },
  { name: "Salted Caramel", color: "#B87E56", note: "A little bit playful" },
  { name: "Lavender Cream", color: "#B79BD9", note: "Calm dreams & cozy evenings" },
];

export function DelightsExperience({ delights }: { delights: DelightsConfig }) {
  const [cardOpen, setCardOpen] = useState(false);
  const [tastedPraline, setTastedPraline] = useState<number | null>(null);
  const [hugCount, setHugCount] = useState(0);
  const [candlesLit, setCandlesLit] = useState([true, true, true]);

  if (!delights.enabled || delights.enabled.length === 0) return null;

  const allBlownOut = candlesLit.every((c) => !c);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* 1. Digital Greeting Card */}
      {delights.enabled.includes("greeting-card") && (
        <div className="rounded-[26px] border border-[#F0D7E1] bg-white p-6 shadow-lovique flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#A34F72]">
              <Gift className="h-3.5 w-3.5" /> Keepsake Greeting Card
            </span>
            <button
              type="button"
              onClick={() => setCardOpen((o) => !o)}
              className="text-xs font-medium text-[#A34F72] underline cursor-pointer"
            >
              {cardOpen ? "Close Card" : "Open Card"}
            </button>
          </div>
          <motion.button
            type="button"
            onClick={() => setCardOpen((o) => !o)}
            whileHover={{ y: -2 }}
            className="w-full rounded-2xl border border-[#E9D6C2] bg-gradient-to-br from-[#FFF9F4] to-[#FCE8EF]/65 p-6 text-center min-h-[148px] flex flex-col items-center justify-center cursor-pointer"
          >
            {!cardOpen ? (
              <>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#A34F72]">Front Cover</p>
                <p className="mt-2 font-editorial text-2xl text-[#49343E]">
                  {delights.greetingCardFront || "A Little Keepsake, Just For You"}
                </p>
                <span className="mt-3 text-xs text-[#7B616E]">Tap to open inside &rarr;</span>
              </>
            ) : (
              <>
                <p className="font-handwritten text-3xl text-[#A34F72]">Inside Note</p>
                <p className="mt-2 font-brand italic text-lg leading-relaxed text-[#49343E]">
                  &ldquo;{delights.greetingCardInside || "Wishing you endless warmth and joy."}&rdquo;
                </p>
              </>
            )}
          </motion.button>
        </div>
      )}

      {/* 2. Virtual Box of Chocolates */}
      {delights.enabled.includes("virtual-chocolates") && (
        <div className="rounded-[26px] border border-[#F0D7E1] bg-white p-6 shadow-lovique space-y-4">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#A34F72]">
            <Sparkles className="h-3.5 w-3.5" /> Artisanal Chocolate Box
          </span>
          <p className="text-xs text-[#7B616E]">
            {delights.chocolateNote || "Tap any chocolate truffle to taste its sweet note."}
          </p>
          <div className="grid grid-cols-3 gap-2.5 rounded-2xl bg-[#63364B] p-4">
            {PRALINES.map((p, idx) => (
              <motion.button
                key={p.name}
                type="button"
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                onClick={() => setTastedPraline(idx)}
                className={cn(
                  "flex flex-col items-center justify-center rounded-xl bg-[#4E283A] p-2.5 text-center border transition-all cursor-pointer",
                  tastedPraline === idx ? "border-[#F5C6D8]" : "border-white/10"
                )}
              >
                <span
                  className="h-8 w-8 rounded-full shadow-inner border border-white/40"
                  style={{ backgroundColor: p.color }}
                />
                <span className="mt-1.5 text-[10px] text-[#FCE8EF] leading-tight">{p.name}</span>
              </motion.button>
            ))}
          </div>
          {tastedPraline !== null && (
            <p className="text-center font-brand italic text-base text-[#A34F72]">
              {PRALINES[tastedPraline].name}: &ldquo;{PRALINES[tastedPraline].note}&rdquo;
            </p>
          )}
        </div>
      )}

      {/* 3. Digital Keepsake Teddy Bear */}
      {delights.enabled.includes("digital-teddy") && (
        <div className="rounded-[26px] border border-[#F0D7E1] bg-white p-6 shadow-lovique text-center space-y-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#A34F72]">
            <Heart className="h-3.5 w-3.5" /> Digital Keepsake Bear · {delights.teddyName || "Mochi"}
          </span>
          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            onClick={() => setHugCount((c) => c + 1)}
            className="mx-auto block cursor-pointer"
            aria-label="Send a hug to the keepsake teddy bear"
          >
            <svg width="130" height="128" viewBox="0 0 140 138" fill="none">
              <circle cx="40" cy="36" r="18" fill="#D9B295" />
              <circle cx="40" cy="36" r="9" fill="#F5C6D8" />
              <circle cx="100" cy="36" r="18" fill="#D9B295" />
              <circle cx="100" cy="36" r="9" fill="#F5C6D8" />
              <circle cx="70" cy="60" r="34" fill="#E3C1A6" />
              <ellipse cx="70" cy="108" rx="34" ry="26" fill="#D9B295" />
              <ellipse cx="70" cy="68" rx="14" ry="11" fill="#FFF4EA" />
              <circle cx="58" cy="54" r="3.4" fill="#49343E" />
              <circle cx="82" cy="54" r="3.4" fill="#49343E" />
              <ellipse cx="70" cy="64" rx="5" ry="3.5" fill="#63364B" />
              <path d="M56 88L70 96L84 88L70 82Z" fill="#C45B85" />
            </svg>
          </motion.button>
          <p className="text-xs text-[#7B616E]">
            {hugCount === 0
              ? `Tap ${delights.teddyName || "Mochi"} for an instant virtual hug.`
              : `${delights.teddyName || "Mochi"} sent you ${hugCount} warm hug${hugCount > 1 ? "s" : ""}!`}
          </p>
        </div>
      )}

      {/* 4. Interactive Celebration Cake & Digital Candles */}
      {delights.enabled.includes("birthday-cake") && (
        <div className="rounded-[26px] border border-[#F0D7E1] bg-white p-6 shadow-lovique text-center space-y-4">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#A34F72]">
            <Cake className="h-3.5 w-3.5" /> Make a Wish Cake
          </span>
          <p className="text-xs text-[#7B616E]">
            {allBlownOut
              ? "Every candle blown out—may your wish come true!"
              : delights.cakeWishText || "Tap each candle flame to blow them out!"}
          </p>

          <div className="mx-auto flex flex-col items-center pt-2">
            {/* Candles */}
            <div className="flex items-end gap-5 mb-1">
              {candlesLit.map((lit, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() =>
                    setCandlesLit((prev) => prev.map((c, i) => (i === idx ? !c : c)))
                  }
                  aria-label={lit ? `Blow out candle ${idx + 1}` : `Relight candle ${idx + 1}`}
                  className="flex flex-col items-center cursor-pointer group"
                >
                  <span
                    className={cn(
                      "h-5 w-3 rounded-full transition-all duration-300",
                      lit
                        ? "bg-gradient-to-t from-[#F59E0B] via-[#FCD34D] to-[#FFFBEB] shadow-[0_0_12px_#FCD34D] animate-pulse"
                        : "bg-transparent"
                    )}
                  />
                  <span className="mt-0.5 h-8 w-2.5 rounded-t-sm bg-[#F5C6D8] border border-[#E2A5C0]" />
                </button>
              ))}
            </div>
            {/* Cake Tiers */}
            <div className="h-6 w-36 rounded-t-2xl bg-[#FCE8EF] border border-[#F0C8D9]" />
            <div className="h-12 w-44 rounded-b-2xl rounded-t-md bg-gradient-to-b from-[#FFF9F4] to-[#FFF1E8] border border-[#E9D6C2] flex items-center justify-center">
              <span className="font-handwritten text-xl text-[#A34F72]">Make a Wish</span>
            </div>
          </div>

          {allBlownOut && (
            <button
              type="button"
              onClick={() => setCandlesLit([true, true, true])}
              className="text-xs text-[#A34F72] underline cursor-pointer"
            >
              Relight candles
            </button>
          )}
        </div>
      )}
    </div>
  );
}
