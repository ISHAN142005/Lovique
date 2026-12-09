"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MailOpen, RotateCcw, Volume2 } from "lucide-react";
import { WaxSeal } from "@/components/decorations/FloralElements";
import { cn } from "@/lib/utils";
import type { EnvelopeStyleId, LetterConfig, LetterFontId, StationeryId, WaxSealId } from "@/types/gift";

export const STATIONERY_STYLES: Record<
  StationeryId,
  { name: string; bg: string; border: string; ink: string; accent: string }
> = {
  "warm-ivory-cotton": {
    name: "Warm Ivory Cotton",
    bg: "#FFFDF9",
    border: "#E9D6C2",
    ink: "#49343E",
    accent: "#A34F72",
  },
  "blush-petal-vellum": {
    name: "Blush Petal Vellum",
    bg: "#FFF5F8",
    border: "#F0C9D9",
    ink: "#49343E",
    accent: "#C45B85",
  },
  "champagne-deckle": {
    name: "Champagne Deckle",
    bg: "#FDF7EE",
    border: "#DFC8AC",
    ink: "#4B3A35",
    accent: "#9E6A4E",
  },
  "vintage-parchment": {
    name: "Vintage Parchment",
    bg: "#F8EFE2",
    border: "#D8C1A5",
    ink: "#4A3832",
    accent: "#8A4D5E",
  },
  "lavender-botanical": {
    name: "Lavender Botanical",
    bg: "#FAF7FE",
    border: "#DFD0F5",
    ink: "#43344F",
    accent: "#7E4A82",
  },
};

export const ENVELOPE_STYLES: Record<
  EnvelopeStyleId,
  { name: string; body: string; flap: string; liner: string; text: string }
> = {
  "rosewood-liner": { name: "Ivory & Rosewood", body: "#FFF7F2", flap: "#F7EAE4", liner: "#A34F72", text: "#49343E" },
  "ivory-pearl": { name: "Pearl Silk", body: "#FFFDF9", flap: "#F5EEE6", liner: "#E9D6C2", text: "#49343E" },
  "blush-satin": { name: "Blush Satin", body: "#FCE8EF", flap: "#F5D0DF", liner: "#C45B85", text: "#63364B" },
  "champagne-gold": { name: "Champagne Linen", body: "#F6EAD9", flap: "#EAD8C0", liner: "#B38A62", text: "#4A3A30" },
  "deep-berry-velvet": { name: "Deep Berry Velvet", body: "#63364B", flap: "#76415A", liner: "#F5C6D8", text: "#FFF9F4" },
};

const SEAL_MONOGRAMS: Record<WaxSealId, string> = {
  "lq-monogram": "LQ",
  "rose-crest": "✿",
  "bow-emblem": "∞",
  "heart-botanical": "♥",
  "star-seal": "✦",
};

const FONT_CLASSES: Record<LetterFontId, string> = {
  allura: "font-handwritten text-2xl sm:text-[28px] leading-[1.55]",
  cormorant: "font-brand italic text-lg sm:text-xl leading-relaxed",
  playfair: "font-editorial text-base sm:text-lg leading-relaxed",
  "dm-sans": "font-sans text-sm sm:text-base leading-relaxed",
};

interface InteractiveEnvelopeLetterProps {
  letter: LetterConfig;
  recipientName?: string;
  senderName?: string;
  defaultOpen?: boolean;
}

export function InteractiveEnvelopeLetter({
  letter,
  recipientName,
  senderName,
  defaultOpen = false,
}: InteractiveEnvelopeLetterProps) {
  const [opened, setOpened] = useState(defaultOpen);
  const stationery = STATIONERY_STYLES[letter.stationery] ?? STATIONERY_STYLES["warm-ivory-cotton"];
  const envelope = ENVELOPE_STYLES[letter.envelope] ?? ENVELOPE_STYLES["rosewood-liner"];
  const sealGlyph = SEAL_MONOGRAMS[letter.waxSeal] ?? "LQ";

  return (
    <div className="mx-auto w-full max-w-2xl">
      <AnimatePresence mode="wait">
        {!opened ? (
          <motion.button
            key="sealed-envelope"
            type="button"
            onClick={() => setOpened(true)}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.4 }}
            className="group relative mx-auto block w-full max-w-lg rounded-[28px] border border-[#E5C9D4] p-7 sm:p-10 text-center shadow-lovique-lg overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A34F72]"
            style={{ backgroundColor: envelope.body, color: envelope.text }}
          >
            {/* Top decorative envelope flap SVG */}
            <svg
              viewBox="0 0 480 150"
              className="absolute inset-x-0 top-0 w-full h-auto pointer-events-none"
              fill="none"
              aria-hidden="true"
            >
              <path d="M0 0H480L240 128L0 0Z" fill={envelope.flap} />
              <path d="M0 0L240 128L480 0" stroke={envelope.liner} strokeOpacity="0.35" strokeWidth="2" />
            </svg>

            <div className="relative z-10 pt-10 pb-3 flex flex-col items-center">
              <motion.div
                whileHover={{ scale: 1.08, rotate: -4 }}
                transition={{ type: "spring", stiffness: 280, damping: 18 }}
              >
                <WaxSeal color={letter.waxColor || "#A34F72"} monogram={sealGlyph} size={66} />
              </motion.div>

              <p className="mt-5 text-[11px] uppercase tracking-[0.22em] opacity-75">
                A Sealed Letter {recipientName ? `For ${recipientName}` : ""}
              </p>
              <p className="mt-2 font-editorial text-xl sm:text-2xl font-medium">
                Tap the wax seal to open
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-white/80 px-4 py-1.5 text-xs font-medium text-[#63364B] shadow-2xs">
                <MailOpen className="h-3.5 w-3.5 text-[#A34F72]" />
                Break Wax Seal
              </span>
            </div>
          </motion.button>
        ) : (
          <motion.div
            key="opened-letter"
            initial={{ opacity: 0, y: 26, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="relative rounded-[30px] border p-7 sm:p-11 shadow-lovique-lg bg-cotton-stationery"
            style={{
              backgroundColor: stationery.bg,
              borderColor: stationery.border,
              color: stationery.ink,
            }}
          >
            {/* Subtle corner wax seal badge */}
            <div className="flex items-start justify-between gap-4 border-b pb-5" style={{ borderColor: stationery.border }}>
              <div>
                <p
                  className="text-[10px] uppercase tracking-[0.22em]"
                  style={{ color: stationery.accent }}
                >
                  Personal Letter {recipientName ? `· For ${recipientName}` : ""}
                </p>
                <p className="mt-2 font-handwritten text-3xl sm:text-4xl" style={{ color: stationery.accent }}>
                  {letter.salutation || (recipientName ? `Dearest ${recipientName},` : "Dearest,")}
                </p>
              </div>
              <WaxSeal color={letter.waxColor || "#A34F72"} monogram={sealGlyph} size={48} />
            </div>

            {/* Letter Body */}
            <div className={cn("mt-6 whitespace-pre-line", FONT_CLASSES[letter.font])}>
              {letter.body || "Write your heartfelt message here..."}
            </div>

            {/* Optional Voice Note Attachment */}
            {letter.voiceNoteUrl && (
              <div
                className="mt-7 rounded-2xl border p-4 flex flex-col sm:flex-row sm:items-center gap-3"
                style={{
                  borderColor: stationery.border,
                  backgroundColor: "rgba(255,255,255,0.75)",
                }}
              >
                <div className="flex items-center gap-2 text-xs font-medium text-[#63364B] shrink-0">
                  <Volume2 className="h-4 w-4 text-[#A34F72]" />
                  Attached Voice Note
                </div>
                <audio controls src={letter.voiceNoteUrl} className="w-full h-9" />
              </div>
            )}

            {/* Closing & Signature */}
            <div className="mt-8 flex flex-wrap items-end justify-between gap-4 border-t pt-5" style={{ borderColor: stationery.border }}>
              <div>
                <p className="text-sm opacity-75">{letter.closing || "Warmly,"}</p>
                <p
                  className="mt-1 font-handwritten text-3xl sm:text-4xl"
                  style={{ color: stationery.accent }}
                >
                  {letter.signature || senderName || "With Love"}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setOpened(false)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#EED2DE] bg-white/80 px-3.5 py-1.5 text-xs font-medium text-[#63364B] hover:bg-[#FCE8EF] cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" />
                Fold Back into Envelope
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
