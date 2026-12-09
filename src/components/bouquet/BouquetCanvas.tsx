"use client";

import React from "react";
import { motion } from "framer-motion";
import type {
  BouquetBackgroundId,
  BouquetConfig,
  FlowerType,
  FoliageId,
  RibbonColorId,
  WrappingPaperId,
} from "@/types/gift";
import { cn } from "@/lib/utils";

export interface FlowerCatalogItem {
  type: FlowerType;
  name: string;
  category: "roses" | "tulips-lilies" | "meadow" | "accents";
  meaning: string;
  swatch: string;
}

export const FLOWER_CATALOG: FlowerCatalogItem[] = [
  { type: "rose-blush", name: "Blush Rose", category: "roses", meaning: "Admiration & sweetness", swatch: "#F5B8D0" },
  { type: "rose-crimson", name: "Crimson Rose", category: "roses", meaning: "Deep devotion", swatch: "#B9436D" },
  { type: "rose-ivory", name: "Ivory Rose", category: "roses", meaning: "Grace & purity", swatch: "#FFF4E8" },
  { type: "rose-peach", name: "Peach Rose", category: "roses", meaning: "Warmth & gratitude", swatch: "#F8C8B0" },
  { type: "peony-rose", name: "Garden Peony", category: "roses", meaning: "Romance & good fortune", swatch: "#F2A1C2" },
  { type: "tulip-pink", name: "Pink Tulip", category: "tulips-lilies", meaning: "Caring affection", swatch: "#F29BC0" },
  { type: "tulip-cream", name: "Cream Tulip", category: "tulips-lilies", meaning: "Timeless elegance", swatch: "#FFF0DA" },
  { type: "lily-white", name: "White Lily", category: "tulips-lilies", meaning: "Radiant serenity", swatch: "#FFFFFF" },
  { type: "orchid-lavender", name: "Lavender Orchid", category: "tulips-lilies", meaning: "Rare beauty", swatch: "#DAC4F5" },
  { type: "sunflower", name: "Sunflower", category: "meadow", meaning: "Unwavering sunshine", swatch: "#F4C257" },
  { type: "daisy", name: "Meadow Daisy", category: "meadow", meaning: "Joyful loyalty", swatch: "#FFFDF6" },
  { type: "cherry-blossom", name: "Cherry Blossom", category: "accents", meaning: "Fleeting magic", swatch: "#FAD4E4" },
  { type: "babys-breath", name: "Baby's Breath", category: "accents", meaning: "Everlasting tenderness", swatch: "#FAF6F0" },
  { type: "lavender-sprig", name: "Lavender Sprig", category: "accents", meaning: "Calm & devotion", swatch: "#BFA2E3" },
];

export const WRAPPING_STYLES: Record<
  WrappingPaperId,
  { name: string; back: string; front: string; stroke: string; lining: string }
> = {
  "blush-silk": { name: "Blush Silk", back: "#FCE8EF", front: "#F5C6D8", stroke: "#E2A5C0", lining: "#FFF4F7" },
  "warm-kraft": { name: "Warm Kraft Linen", back: "#EEDCC8", front: "#DFC3A5", stroke: "#C4A383", lining: "#FAF1E6" },
  "ivory-linen": { name: "Ivory Cotton", back: "#FFFDF9", front: "#F8F1E7", stroke: "#E5D5C3", lining: "#FFFFFF" },
  "champagne-foil": { name: "Champagne Foil", back: "#F5E8D6", front: "#E9D3B8", stroke: "#CFAF89", lining: "#FFF9F0" },
  "lavender-mist": { name: "Lavender Mist", back: "#EFE7FA", front: "#DFD0F5", stroke: "#C1A9E3", lining: "#FAF7FE" },
  "rosewood-velvet": { name: "Rosewood Velvet", back: "#A34F72", front: "#7E3A57", stroke: "#63364B", lining: "#F5C6D8" },
};

export const RIBBON_STYLES: Record<
  RibbonColorId,
  { name: string; fill: string; stroke: string; knot: string }
> = {
  "rosewood-satin": { name: "Rosewood Satin", fill: "#C45B85", stroke: "#8C3E5E", knot: "#63364B" },
  "blush-pearl": { name: "Blush Pearl", fill: "#F5C6D8", stroke: "#C985A2", knot: "#A34F72" },
  "champagne-gold": { name: "Champagne Gold", fill: "#DFC3A0", stroke: "#AE8C64", knot: "#8C6B46" },
  "deep-berry": { name: "Deep Berry", fill: "#63364B", stroke: "#422231", knot: "#321824" },
  "ivory-lace": { name: "Ivory Lace", fill: "#FFF7EE", stroke: "#D5BFA8", knot: "#B4977E" },
  "soft-lavender": { name: "Soft Lavender", fill: "#C3A8E8", stroke: "#8A6BB3", knot: "#6B4E91" },
};

export const FOLIAGE_STYLES: Record<FoliageId, { name: string; stem: string; leaf: string; leafLight: string }> = {
  eucalyptus: { name: "Silver Eucalyptus", stem: "#829C84", leaf: "#A8BEA8", leafLight: "#C4D6C4" },
  "olive-sprig": { name: "Olive Sprigs", stem: "#7D8B68", leaf: "#9DAA86", leafLight: "#BCC7A9" },
  fern: { name: "Botanical Fern", stem: "#698B6B", leaf: "#88AD8A", leafLight: "#ABD0AD" },
  "golden-leaves": { name: "Gilded Leaves", stem: "#B89566", leaf: "#DEC299", leafLight: "#F0DEC2" },
  none: { name: "No Foliage", stem: "transparent", leaf: "transparent", leafLight: "transparent" },
};

export const BOUQUET_BACKGROUNDS: Record<
  BouquetBackgroundId,
  { name: string; bg: string; isDark?: boolean }
> = {
  "ivory-atelier": { name: "Warm Ivory", bg: "radial-gradient(circle at 50% 35%, #FFFFFF 0%, #FFF9F4 75%)" },
  "blush-cloud": { name: "Blush Cloud", bg: "radial-gradient(circle at 50% 35%, #FCE8EF 0%, #FFF9F4 78%)" },
  "lavender-dream": { name: "Lavender Dream", bg: "radial-gradient(circle at 50% 35%, #EFE7FA 0%, #FAF7FE 78%)" },
  "champagne-glow": { name: "Champagne Glow", bg: "radial-gradient(circle at 50% 35%, #F8EBD9 0%, #FFFBF5 78%)" },
  "midnight-velvet": { name: "Velvet Berry", bg: "radial-gradient(circle at 50% 35%, #7A425D 0%, #4E273A 82%)", isDark: true },
};

function FlowerBloom({ type, scale = 1 }: { type: FlowerType; scale?: number }) {
  return (
    <g transform={`scale(${scale})`}>
      {(type === "rose-blush" || type === "rose-crimson" || type === "rose-ivory" || type === "rose-peach") && (() => {
        const pal =
          type === "rose-crimson"
            ? { outer: "#B9436D", mid: "#D35E88", inner: "#8E2B50", stroke: "#FCE8EF" }
            : type === "rose-ivory"
            ? { outer: "#FFF5EA", mid: "#FFFDF9", inner: "#F5E4D3", stroke: "#C9AA8E" }
            : type === "rose-peach"
            ? { outer: "#F9C8B2", mid: "#FCDACA", inner: "#EBA68B", stroke: "#B86E58" }
            : { outer: "#F8C8DC", mid: "#F5B1CE", inner: "#E995BA", stroke: "#A34F72" };
        return (
          <>
            <circle cx="0" cy="0" r="21" fill={pal.outer} stroke={pal.stroke} strokeOpacity="0.3" strokeWidth="1" />
            <circle cx="-7" cy="-4" r="12" fill={pal.mid} />
            <circle cx="7" cy="4" r="12" fill={pal.inner} />
            <path
              d="M-6 -1C-6 -7 2 -8 6 -3C8 1 5 6 0 6C-4 6 -6 3 -3 -1C-1 -4 3 -3 2 1"
              stroke={pal.stroke}
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </>
        );
      })()}

      {type === "peony-rose" && (
        <>
          <circle cx="-11" cy="-4" r="14" fill="#F6B8D2" />
          <circle cx="11" cy="-4" r="14" fill="#FAD2E3" />
          <circle cx="0" cy="10" r="15" fill="#EDA2C2" />
          <circle cx="0" cy="-10" r="14" fill="#FCE0EC" />
          <circle cx="0" cy="0" r="12" fill="#F5B8D2" stroke="#D17B9F" strokeWidth="1" />
          <circle cx="0" cy="0" r="4" fill="#F7E3B5" />
        </>
      )}

      {(type === "tulip-pink" || type === "tulip-cream") && (
        <>
          <path
            d="M-15 6C-17 -12 -7 -22 0 -16C7 -22 17 -12 15 6C11 17 -11 17 -15 6Z"
            fill={type === "tulip-pink" ? "#F49EC2" : "#FFF2DD"}
            stroke={type === "tulip-pink" ? "#C76991" : "#DFC19E"}
            strokeWidth="1.1"
          />
          <path
            d="M-6 8C-7 -8 -2 -18 0 -20C2 -18 7 -8 6 8"
            fill={type === "tulip-pink" ? "#FBD5E5" : "#FFFBF4"}
            fillOpacity="0.7"
          />
        </>
      )}

      {type === "sunflower" && (
        <>
          {Array.from({ length: 12 }).map((_, i) => (
            <ellipse
              key={i}
              cx="0"
              cy="-16"
              rx="4.2"
              ry="9.5"
              transform={`rotate(${i * 30})`}
              fill={i % 2 === 0 ? "#F4C257" : "#F8D47C"}
            />
          ))}
          <circle cx="0" cy="0" r="10.5" fill="#6B442A" />
          <circle cx="0" cy="0" r="7" fill="#8A5C3B" stroke="#EBC172" strokeDasharray="1.5 2.5" strokeWidth="1" />
        </>
      )}

      {type === "lily-white" && (
        <>
          {Array.from({ length: 6 }).map((_, i) => (
            <ellipse
              key={i}
              cx="0"
              cy="-12"
              rx="6"
              ry="14"
              transform={`rotate(${i * 60})`}
              fill="#FFFDF9"
              stroke="#E9D6C2"
              strokeWidth="1"
            />
          ))}
          <circle cx="0" cy="0" r="4" fill="#E8C27A" />
        </>
      )}

      {type === "daisy" && (
        <>
          {Array.from({ length: 10 }).map((_, i) => (
            <ellipse
              key={i}
              cx="0"
              cy="-12"
              rx="4"
              ry="9"
              transform={`rotate(${i * 36})`}
              fill="#FFFFFF"
              stroke="#EFE2D6"
              strokeWidth="0.8"
            />
          ))}
          <circle cx="0" cy="0" r="6.5" fill="#F4C764" />
        </>
      )}

      {type === "orchid-lavender" && (
        <>
          <ellipse cx="0" cy="-13" rx="9" ry="13" fill="#E9DDF8" stroke="#BEA2E0" strokeWidth="1" />
          <ellipse cx="-13" cy="0" rx="13" ry="8.5" fill="#F2EAFB" stroke="#BEA2E0" strokeWidth="1" />
          <ellipse cx="13" cy="0" rx="13" ry="8.5" fill="#F2EAFB" stroke="#BEA2E0" strokeWidth="1" />
          <ellipse cx="-8" cy="12" rx="8" ry="11" transform="rotate(18 -8 12)" fill="#D9C1F3" />
          <ellipse cx="8" cy="12" rx="8" ry="11" transform="rotate(-18 8 12)" fill="#D9C1F3" />
          <circle cx="0" cy="1" r="4.8" fill="#B65B89" />
        </>
      )}

      {type === "cherry-blossom" && (
        <>
          {Array.from({ length: 5 }).map((_, i) => (
            <ellipse
              key={i}
              cx="0"
              cy="-10"
              rx="6.2"
              ry="9.5"
              transform={`rotate(${i * 72})`}
              fill="#FAD7E6"
              stroke="#EAACC7"
              strokeWidth="0.9"
            />
          ))}
          <circle cx="0" cy="0" r="4" fill="#C45B85" />
        </>
      )}

      {type === "babys-breath" && (
        <g fill="#FFFDF9" stroke="#E9D6C2" strokeWidth="0.9">
          <path d="M0 14V-8M0 2L-10 -8M0 2L10 -8" stroke="#99B096" strokeWidth="1.2" />
          <circle cx="0" cy="-10" r="4.2" />
          <circle cx="-11" cy="-9" r="3.6" />
          <circle cx="11" cy="-9" r="3.6" />
          <circle cx="-6" cy="-16" r="3" />
          <circle cx="6" cy="-16" r="3" />
        </g>
      )}

      {type === "lavender-sprig" && (
        <g>
          <path d="M0 18V-18" stroke="#859C83" strokeWidth="1.6" strokeLinecap="round" />
          {[-14, -9, -4, 1, 6].map((y, idx) => (
            <g key={idx}>
              <ellipse cx="-4" cy={y} rx="3.2" ry="2" transform={`rotate(-25 -4 ${y})`} fill="#B99AE0" />
              <ellipse cx="4" cy={y} rx="3.2" ry="2" transform={`rotate(25 4 ${y})`} fill="#CAB2EB" />
            </g>
          ))}
        </g>
      )}
    </g>
  );
}

// Precomputed natural floral arrangement coordinates inside the bouquet dome
const BLOOM_SLOTS: { x: number; y: number; rot: number; scale: number }[] = [
  { x: 180, y: 112, rot: 0, scale: 1.15 },
  { x: 142, y: 122, rot: -12, scale: 1.02 },
  { x: 218, y: 122, rot: 12, scale: 1.02 },
  { x: 162, y: 84, rot: -6, scale: 0.96 },
  { x: 200, y: 84, rot: 6, scale: 0.96 },
  { x: 124, y: 98, rot: -18, scale: 0.92 },
  { x: 236, y: 98, rot: 18, scale: 0.92 },
  { x: 152, y: 148, rot: -8, scale: 0.96 },
  { x: 208, y: 148, rot: 8, scale: 0.96 },
  { x: 180, y: 144, rot: 0, scale: 1.02 },
  { x: 180, y: 66, rot: 0, scale: 0.88 },
  { x: 112, y: 132, rot: -22, scale: 0.88 },
  { x: 248, y: 132, rot: 22, scale: 0.88 },
  { x: 136, y: 74, rot: -14, scale: 0.85 },
  { x: 224, y: 74, rot: 14, scale: 0.85 },
  { x: 168, y: 162, rot: -5, scale: 0.88 },
  { x: 194, y: 162, rot: 5, scale: 0.88 },
  { x: 104, y: 108, rot: -24, scale: 0.82 },
  { x: 256, y: 108, rot: 24, scale: 0.82 },
  { x: 180, y: 98, rot: 4, scale: 0.9 },
];

interface BouquetCanvasProps {
  bouquet: BouquetConfig;
  animateReveal?: boolean;
  revealKey?: number;
  className?: string;
}

export function BouquetCanvas({
  bouquet,
  animateReveal = true,
  revealKey = 0,
  className,
}: BouquetCanvasProps) {
  const wrap = WRAPPING_STYLES[bouquet.wrapping] ?? WRAPPING_STYLES["blush-silk"];
  const ribbon = RIBBON_STYLES[bouquet.ribbon] ?? RIBBON_STYLES["rosewood-satin"];
  const foliage = FOLIAGE_STYLES[bouquet.foliage] ?? FOLIAGE_STYLES.eucalyptus;
  const bgStyle = BOUQUET_BACKGROUNDS[bouquet.background] ?? BOUQUET_BACKGROUNDS["ivory-atelier"];

  const maxSlots = bouquet.size === "petite" ? 8 : bouquet.size === "lush" ? 18 : 13;
  const expandedStems: FlowerType[] = [];
  for (const item of bouquet.flowers) {
    for (let i = 0; i < item.count; i += 1) {
      if (expandedStems.length < maxSlots) {
        expandedStems.push(item.type);
      }
    }
  }

  const sizeMultiplier = bouquet.size === "petite" ? 0.9 : bouquet.size === "lush" ? 1.07 : 1;

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[28px] border border-[#F0D7E1] p-5 sm:p-7 flex flex-col items-center justify-center",
        className
      )}
      style={{ background: bgStyle.bg }}
    >
      <svg
        key={revealKey}
        viewBox="0 0 360 335"
        className="w-full max-w-[340px] h-auto"
        fill="none"
        role="img"
        aria-label={`Custom digital bouquet with ${expandedStems.length} blooms wrapped in ${wrap.name}`}
      >
        {/* Subtle atelier circle */}
        <circle
          cx="180"
          cy="142"
          r="114"
          fill={bgStyle.isDark ? "rgba(255,249,244,0.06)" : "rgba(255,255,255,0.68)"}
          stroke={bgStyle.isDark ? "rgba(233,214,194,0.28)" : "#EED4DF"}
          strokeWidth="1.2"
        />

        {/* Decorative Foliage */}
        {bouquet.foliage !== "none" && (
          <motion.g
            initial={animateReveal ? { opacity: 0, scale: 0.92 } : false}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <path d="M180 218C140 174 102 128 84 82" stroke={foliage.stem} strokeWidth="2.4" strokeLinecap="round" />
            <ellipse cx="102" cy="108" rx="14" ry="7" transform="rotate(-38 102 108)" fill={foliage.leaf} />
            <ellipse cx="122" cy="138" rx="13" ry="6.5" transform="rotate(-26 122 138)" fill={foliage.leafLight} />
            <ellipse cx="89" cy="85" rx="10" ry="5.5" transform="rotate(-50 89 85)" fill={foliage.leafLight} />

            <path d="M180 218C220 174 258 128 276 82" stroke={foliage.stem} strokeWidth="2.4" strokeLinecap="round" />
            <ellipse cx="258" cy="108" rx="14" ry="7" transform="rotate(38 258 108)" fill={foliage.leaf} />
            <ellipse cx="238" cy="138" rx="13" ry="6.5" transform="rotate(26 238 138)" fill={foliage.leafLight} />
            <ellipse cx="271" cy="85" rx="10" ry="5.5" transform="rotate(50 271 85)" fill={foliage.leafLight} />

            <path d="M180 210V56" stroke={foliage.stem} strokeWidth="2" strokeLinecap="round" />
            <ellipse cx="171" cy="64" rx="8" ry="4.5" transform="rotate(-30 171 64)" fill={foliage.leafLight} />
            <ellipse cx="189" cy="64" rx="8" ry="4.5" transform="rotate(30 189 64)" fill={foliage.leaf} />
          </motion.g>
        )}

        {/* Back Wrapping Cone */}
        <path
          d="M96 156L180 298L264 156C230 138 130 138 96 156Z"
          fill={wrap.back}
          stroke={wrap.stroke}
          strokeWidth="1.6"
        />
        <path
          d="M112 152L180 288L248 152C216 142 144 142 112 152Z"
          fill={wrap.lining}
          stroke={wrap.stroke}
          strokeOpacity="0.45"
          strokeWidth="1"
        />

        {/* Staggered Blooms */}
        {expandedStems.map((flowerType, idx) => {
          const slot = BLOOM_SLOTS[idx % BLOOM_SLOTS.length];
          return (
            <motion.g
              key={`${flowerType}-${idx}`}
              initial={animateReveal ? { opacity: 0, scale: 0.4 } : false}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                duration: 0.45,
                delay: animateReveal ? Math.min(idx * 0.045, 0.7) : 0,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{ transformOrigin: `${slot.x}px ${slot.y}px` }}
            >
              <g transform={`translate(${slot.x} ${slot.y}) rotate(${slot.rot})`}>
                <FlowerBloom type={flowerType} scale={slot.scale * sizeMultiplier} />
              </g>
            </motion.g>
          );
        })}

        {/* Front Folded Silk Wrapping */}
        <path
          d="M116 174L180 300L244 174C214 188 146 188 116 174Z"
          fill={wrap.front}
          fillOpacity="0.95"
          stroke={wrap.stroke}
          strokeWidth="1.5"
        />
        <path
          d="M122 178L180 296L173 187C155 186 136 183 122 178Z"
          fill={wrap.lining}
          fillOpacity="0.45"
        />

        {/* Satin Ribbon Bow */}
        <g transform="translate(180 232)">
          <path
            d="M0 0C-13 -14 -36 -16 -40 -4C-43 6 -29 14 -14 10C-7 8 -3 4 0 0Z"
            fill={ribbon.fill}
            stroke={ribbon.stroke}
            strokeWidth="1.4"
          />
          <path
            d="M0 0C13 -14 36 -16 40 -4C43 6 29 14 14 10C7 8 3 4 0 0Z"
            fill={ribbon.fill}
            stroke={ribbon.stroke}
            strokeWidth="1.4"
          />
          <path d="M-4 6C-10 26 -21 44 -32 58" stroke={ribbon.fill} strokeWidth="4.4" strokeLinecap="round" />
          <path d="M4 6C10 26 21 44 32 58" stroke={ribbon.fill} strokeWidth="4.4" strokeLinecap="round" />
          <ellipse cx="0" cy="2" rx="7" ry="5.5" fill={ribbon.knot} />
          <circle cx="0" cy="2" r="2.2" fill="#E9D6C2" />
        </g>

        {/* Sparkle accents */}
        <g fill="#E9D6C2">
          <path d="M74 132L76 137L81 139L76 141L74 146L72 141L67 139L72 137Z" />
          <path d="M286 126L288 131L293 133L288 135L286 140L284 135L279 133L284 131Z" />
        </g>
      </svg>

      {/* Personalized Bouquet Gift Card */}
      {(bouquet.cardMessage || bouquet.cardSignature) && (
        <div className="mt-2 w-full max-w-xs rounded-2xl border border-[#E9D6C2] bg-[#FFFDF9]/95 px-4 py-3 text-center shadow-lovique">
          {bouquet.cardMessage && (
            <p className="font-brand italic text-base leading-snug text-[#49343E]">
              &ldquo;{bouquet.cardMessage}&rdquo;
            </p>
          )}
          {bouquet.cardSignature && (
            <p className="mt-1 font-handwritten text-xl text-[#A34F72]">
              — {bouquet.cardSignature}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
