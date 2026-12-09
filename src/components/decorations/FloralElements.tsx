"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function SatinBow({
  color = "#C45B85",
  accent = "#F5C6D8",
  className,
  size = 54,
}: {
  color?: string;
  accent?: string;
  className?: string;
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={Math.round(size * 0.72)}
      viewBox="0 0 80 58"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M40 25C33 12 15 6 8 15C3 22 10 31 22 30C30 29 36 27 40 25Z"
        fill={accent}
        stroke={color}
        strokeWidth="1.8"
      />
      <path
        d="M40 25C47 12 65 6 72 15C77 22 70 31 58 30C50 29 44 27 40 25Z"
        fill={accent}
        stroke={color}
        strokeWidth="1.8"
      />
      <path
        d="M37 29C33 39 27 47 20 53"
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M43 29C47 39 53 47 60 53"
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <ellipse cx="40" cy="25" rx="5.5" ry="4.5" fill={color} />
      <circle cx="40" cy="25" r="1.8" fill="#FFF9F4" />
    </svg>
  );
}

export function WaxSeal({
  color = "#A34F72",
  monogram = "LQ",
  size = 56,
  className,
}: {
  color?: string;
  monogram?: string;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 72 72"
      fill="none"
      aria-hidden="true"
      className={cn("drop-shadow-[0_6px_12px_rgba(99,54,75,0.28)]", className)}
    >
      <path
        d="M36 4C43 4 46 8 52 9C58 10 64 15 64 22C64 28 68 32 67 38C66 44 63 50 58 55C53 60 46 66 38 66C30 66 25 63 18 59C11 55 7 49 7 41C7 34 4 29 7 22C10 15 16 11 22 8C28 5 31 4 36 4Z"
        fill={color}
      />
      <circle
        cx="36"
        cy="35"
        r="21"
        stroke="#FFF9F4"
        strokeOpacity="0.45"
        strokeWidth="1.4"
      />
      <circle
        cx="36"
        cy="35"
        r="17"
        stroke="#E9D6C2"
        strokeOpacity="0.4"
        strokeWidth="0.9"
        strokeDasharray="2 2.5"
      />
      <text
        x="36"
        y="40"
        textAnchor="middle"
        fill="#FFF9F4"
        fontFamily="Cormorant Garamond, Georgia, serif"
        fontSize="16"
        fontWeight="600"
        letterSpacing="1.5"
      >
        {monogram}
      </text>
    </svg>
  );
}

export function PearlDivider({ className }: { className?: string }) {
  return (
    <div
      className={cn("flex items-center justify-center gap-3 py-2", className)}
      aria-hidden="true"
    >
      <span className="h-px w-16 bg-gradient-to-r from-transparent to-[#E9D6C2]" />
      <span className="h-1.5 w-1.5 rounded-full bg-[#F5C6D8]" />
      <span className="h-2.5 w-2.5 rounded-full border border-[#E9D6C2] bg-[#FFF9F4] shadow-xs" />
      <span className="h-1.5 w-1.5 rounded-full bg-[#F5C6D8]" />
      <span className="h-px w-16 bg-gradient-to-l from-transparent to-[#E9D6C2]" />
    </div>
  );
}

const PETAL_POSITIONS = [
  { left: "6%", delay: 0, duration: 11, size: 14, rotate: 20, color: "#F5C6D8" },
  { left: "18%", delay: 2.2, duration: 13, size: 11, rotate: -35, color: "#FCE8EF" },
  { left: "34%", delay: 4.5, duration: 12, size: 13, rotate: 45, color: "#EFA7C5" },
  { left: "58%", delay: 1.4, duration: 14, size: 12, rotate: -20, color: "#F8C8DC" },
  { left: "76%", delay: 3.6, duration: 11.5, size: 15, rotate: 30, color: "#E9DDF8" },
  { left: "90%", delay: 0.8, duration: 13.5, size: 11, rotate: -40, color: "#F5C6D8" },
];

export function FloatingPetals({
  className,
  density = "soft",
}: {
  className?: string;
  density?: "soft" | "celebration";
}) {
  const petals = density === "celebration" ? [...PETAL_POSITIONS, ...PETAL_POSITIONS.slice(0, 4)] : PETAL_POSITIONS;

  return (
    <div
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
      aria-hidden="true"
    >
      {petals.map((petal, idx) => (
        <motion.svg
          key={idx}
          width={petal.size}
          height={petal.size * 1.35}
          viewBox="0 0 18 24"
          fill="none"
          className="absolute -top-6 opacity-70"
          style={{ left: petal.left }}
          initial={{ y: -24, x: 0, rotate: petal.rotate, opacity: 0 }}
          animate={{
            y: ["0%", "115vh"],
            x: [0, idx % 2 === 0 ? 28 : -28, idx % 2 === 0 ? -12 : 16],
            rotate: [petal.rotate, petal.rotate + 140],
            opacity: [0, 0.72, 0.65, 0],
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay + (idx >= 6 ? 1.8 : 0),
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <path
            d="M9 1C14 5 17 11 15 17C13.5 21.2 10.5 23 9 23C7.5 23 4.5 21.2 3 17C1 11 4 5 9 1Z"
            fill={petal.color}
          />
          <path
            d="M9 4C9 9 9 15 9 21"
            stroke="#FFF9F4"
            strokeOpacity="0.6"
            strokeWidth="0.9"
          />
        </motion.svg>
      ))}
    </div>
  );
}

/**
 * Bespoke luxury Hero illustration: layered floral bouquet in blush silk wrap,
 * wax-sealed envelope, miniature polaroid keepsake, and velvet gift box.
 */
export function HeroAtelierIllustration() {
  return (
    <div className="relative mx-auto w-full max-w-[520px] select-none">
      {/* Soft radial aura */}
      <div
        className="absolute -inset-6 rounded-full opacity-75 blur-3xl"
        style={{
          background:
            "radial-gradient(circle at 50% 45%, #F5C6D8 0%, #E9DDF8 42%, rgba(255,249,244,0) 74%)",
        }}
        aria-hidden="true"
      />

      {/* Main luxury atelier frame */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="relative rounded-[36px] border border-[#EED2DE] bg-gradient-to-b from-[#FFFFFF] via-[#FFF9F5] to-[#FCE8EF]/45 p-6 sm:p-8 shadow-lovique-lg"
      >
        {/* Top boutique header tag */}
        <div className="mb-4 flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-[#A34F72]">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C45B85]" />
            Bespoke Edition
          </span>
          <span className="font-brand italic tracking-normal text-sm normal-case text-[#7B616E]">
            For Clara, with love
          </span>
        </div>

        {/* Center Bouquet + Gift composition SVG */}
        <div className="relative flex items-center justify-center rounded-[26px] bg-gradient-to-b from-[#FFF9F4] to-[#FCE8EF]/55 px-4 py-6 border border-[#F3DCE6]">
          <motion.svg
            viewBox="0 0 360 320"
            className="w-full max-w-[330px] h-auto"
            fill="none"
            role="img"
            aria-label="Illustrated bespoke floral bouquet wrapped in blush silk with satin bow and golden sparkles"
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
          >
            {/* Soft pearl halo */}
            <circle cx="180" cy="148" r="118" fill="#FFF9F4" stroke="#F3D6E2" strokeWidth="1.2" />
            <circle cx="180" cy="148" r="106" stroke="#E9D6C2" strokeWidth="1" strokeDasharray="3 5" />

            {/* Eucalyptus & olive foliage behind blooms */}
            <g opacity="0.92">
              <path d="M180 212C145 170 112 130 95 92" stroke="#8CA38A" strokeWidth="2.4" strokeLinecap="round" />
              <ellipse cx="110" cy="116" rx="14" ry="7" transform="rotate(-35 110 116)" fill="#B5C7B2" />
              <ellipse cx="128" cy="142" rx="13" ry="6.5" transform="rotate(-25 128 142)" fill="#9EB59B" />
              <ellipse cx="98" cy="95" rx="11" ry="5.5" transform="rotate(-48 98 95)" fill="#C6D6C3" />

              <path d="M180 212C215 170 248 130 266 90" stroke="#8CA38A" strokeWidth="2.4" strokeLinecap="round" />
              <ellipse cx="250" cy="115" rx="14" ry="7" transform="rotate(35 250 115)" fill="#B5C7B2" />
              <ellipse cx="232" cy="144" rx="13" ry="6.5" transform="rotate(24 232 144)" fill="#9EB59B" />
              <ellipse cx="262" cy="93" rx="11" ry="5.5" transform="rotate(46 262 93)" fill="#C6D6C3" />

              <path d="M180 205V76" stroke="#8CA38A" strokeWidth="2" strokeLinecap="round" />
            </g>

            {/* Baby's breath delicate sprigs */}
            <g fill="#FFF9F4" stroke="#E9D6C2" strokeWidth="0.9">
              <circle cx="124" cy="86" r="4.5" />
              <circle cx="136" cy="78" r="3.5" />
              <circle cx="116" cy="96" r="3.2" />
              <circle cx="236" cy="84" r="4.5" />
              <circle cx="224" cy="75" r="3.5" />
              <circle cx="244" cy="96" r="3.2" />
              <circle cx="180" cy="64" r="4.2" />
              <circle cx="168" cy="69" r="3.2" />
              <circle cx="192" cy="69" r="3.2" />
            </g>

            {/* Back Wrapping Paper Cone */}
            <path
              d="M104 162L180 284L256 162C225 144 135 144 104 162Z"
              fill="#FCE8EF"
              stroke="#E7BCCF"
              strokeWidth="1.6"
            />
            <path
              d="M118 158L180 278L242 158C214 148 146 148 118 158Z"
              fill="#FFF1E8"
              stroke="#E9D6C2"
              strokeWidth="1.2"
            />

            {/* Lavender Orchid (Left-top) */}
            <g transform="translate(132 108)">
              <ellipse cx="0" cy="-14" rx="10" ry="15" fill="#E9DDF8" stroke="#C5AEE4" strokeWidth="1.1" />
              <ellipse cx="-14" cy="0" rx="14" ry="9" fill="#EFE7FA" stroke="#C5AEE4" strokeWidth="1.1" />
              <ellipse cx="14" cy="0" rx="14" ry="9" fill="#EFE7FA" stroke="#C5AEE4" strokeWidth="1.1" />
              <ellipse cx="-9" cy="13" rx="9" ry="12" transform="rotate(20 -9 13)" fill="#DFCDF5" />
              <ellipse cx="9" cy="13" rx="9" ry="12" transform="rotate(-20 9 13)" fill="#DFCDF5" />
              <circle cx="0" cy="1" r="5" fill="#C45B85" />
            </g>

            {/* Cream Tulip (Right-top) */}
            <g transform="translate(226 110) rotate(12)">
              <path d="M-16 6C-18 -14 -8 -24 0 -18C8 -24 18 -14 16 6C12 18 -12 18 -16 6Z" fill="#FFF4E6" stroke="#E5C8B0" strokeWidth="1.2" />
              <path d="M-7 8C-8 -10 -3 -20 0 -22C3 -20 8 -10 7 8" fill="#FCE4EC" fillOpacity="0.65" />
            </g>

            {/* Center Signature Blush Peony / Rose */}
            <g transform="translate(180 116)">
              <circle cx="0" cy="0" r="30" fill="#F8C8DC" />
              <circle cx="-12" cy="-6" r="18" fill="#F5B8D2" />
              <circle cx="12" cy="-5" r="18" fill="#FCE0EC" />
              <circle cx="0" cy="10" r="19" fill="#EFA7C5" />
              <circle cx="0" cy="-2" r="16" fill="#F8C8DC" stroke="#D989AD" strokeWidth="1.1" />
              <path
                d="M-8 -2C-8 -8 2 -11 7 -6C11 -1 8 7 1 8C-5 9 -9 4 -5 -1C-2 -5 4 -4 3 1"
                stroke="#A34F72"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </g>

            {/* Deep Rosewood Rose (Left-mid) */}
            <g transform="translate(142 148)">
              <circle cx="0" cy="0" r="22" fill="#D5739B" />
              <circle cx="-6" cy="-4" r="13" fill="#E58DB1" />
              <circle cx="6" cy="4" r="13" fill="#C45B85" />
              <path
                d="M-5 -1C-5 -6 2 -7 5 -3C7 0 5 5 0 5C-4 5 -5 2 -3 -1"
                stroke="#FFF9F4"
                strokeOpacity="0.75"
                strokeWidth="1.3"
                strokeLinecap="round"
              />
            </g>

            {/* Ivory Rose (Right-mid) */}
            <g transform="translate(216 149)">
              <circle cx="0" cy="0" r="22" fill="#FFF6EE" stroke="#E9D6C2" strokeWidth="1.2" />
              <circle cx="-5" cy="-3" r="13" fill="#FFFBF7" />
              <circle cx="5" cy="4" r="12" fill="#F9E8D9" />
              <path
                d="M-5 -1C-5 -6 2 -7 5 -3C7 0 5 5 0 5C-4 5 -5 2 -3 -1"
                stroke="#C9A88F"
                strokeWidth="1.3"
                strokeLinecap="round"
              />
            </g>

            {/* Front Silk Folded Wrap */}
            <path
              d="M122 174L180 286L238 174C212 186 148 186 122 174Z"
              fill="#F5C6D8"
              fillOpacity="0.92"
              stroke="#E2A4BF"
              strokeWidth="1.4"
            />
            <path
              d="M128 178L180 284L174 185C156 184 139 182 128 178Z"
              fill="#FCE8EF"
              fillOpacity="0.75"
            />

            {/* Satin Rosewood Bow at Wrap Waist */}
            <g transform="translate(180 226)">
              <path d="M0 0C-12 -14 -34 -16 -38 -4C-41 6 -28 14 -14 10C-7 8 -3 4 0 0Z" fill="#C45B85" stroke="#8C3E5E" strokeWidth="1.4" />
              <path d="M0 0C12 -14 34 -16 38 -4C41 6 28 14 14 10C7 8 3 4 0 0Z" fill="#C45B85" stroke="#8C3E5E" strokeWidth="1.4" />
              <path d="M-4 6C-10 24 -20 40 -30 52" stroke="#A34F72" strokeWidth="4.2" strokeLinecap="round" />
              <path d="M4 6C10 24 20 40 30 52" stroke="#A34F72" strokeWidth="4.2" strokeLinecap="round" />
              <ellipse cx="0" cy="2" rx="7" ry="5.5" fill="#63364B" />
              <circle cx="0" cy="2" r="2.2" fill="#E9D6C2" />
            </g>

            {/* Tiny Gold & Pearl Sparkles */}
            <g fill="#D7B28E">
              <path d="M84 142L86 147L91 149L86 151L84 156L82 151L77 149L82 147Z" />
              <path d="M278 134L280 139L285 141L280 143L278 148L276 143L271 141L276 139Z" />
              <circle cx="96" cy="70" r="2.5" fill="#EFA7C5" />
              <circle cx="270" cy="74" r="2.5" fill="#C9B0EC" />
            </g>
          </motion.svg>

          {/* Floating Wax-Sealed Note Card (bottom-left) */}
          <motion.div
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.35, duration: 0.7 }}
            className="absolute -left-3 sm:-left-6 bottom-5 rounded-2xl border border-[#E9D6C2] bg-[#FFFDF9] px-4 py-3 shadow-lovique max-w-[180px]"
          >
            <div className="flex items-center gap-2.5">
              <WaxSeal size={34} monogram="LQ" />
              <div>
                <p className="font-handwritten text-xl leading-none text-[#63364B]">
                  For your eyes
                </p>
                <p className="mt-0.5 text-[11px] text-[#7B616E]">Wax-sealed letter</p>
              </div>
            </div>
          </motion.div>

          {/* Floating Mini Gift Counter Badge (top-right) */}
          <motion.div
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.45, duration: 0.7 }}
            className="absolute -right-2 sm:-right-5 top-5 rounded-2xl border border-[#F0D7E1] bg-white/95 px-3.5 py-2.5 shadow-lovique"
          >
            <p className="text-[10px] uppercase tracking-[0.18em] text-[#A34F72]">
              Inside this gift
            </p>
            <p className="mt-0.5 text-xs font-medium text-[#49343E]">
              Bouquet · 6 Photos · 3 Boxes
            </p>
          </motion.div>
        </div>

        {/* Bottom signature caption */}
        <div className="mt-5 flex items-center justify-between gap-4 px-1">
          <div>
            <p className="font-editorial text-lg text-[#49343E]">
              &ldquo;Every petal carries a memory.&rdquo;
            </p>
            <p className="text-xs text-[#7B616E]">
              Opens with gentle music, petals & your voice note
            </p>
          </div>
          <SatinBow size={42} />
        </div>
      </motion.div>
    </div>
  );
}
