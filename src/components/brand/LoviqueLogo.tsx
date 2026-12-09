import React from "react";
import { BRAND_CONFIG } from "@/config/brand";
import { cn } from "@/lib/utils";

export type LogoVariant = "wordmark" | "monogram" | "ribbon" | "lockup";
export type LogoTone = "dark" | "light" | "rosewood";
export type LogoSize = "sm" | "md" | "lg" | "xl";

interface LoviqueLogoProps {
  variant?: LogoVariant;
  tone?: LogoTone;
  size?: LogoSize;
  showTagline?: boolean;
  className?: string;
}

const TONE_MAP: Record<LogoTone, { primary: string; secondary: string; accent: string; soft: string }> = {
  dark: {
    primary: "#63364B",
    secondary: "#A34F72",
    accent: "#E9D6C2",
    soft: "#FCE8EF",
  },
  light: {
    primary: "#FFF9F4",
    secondary: "#F5C6D8",
    accent: "#E9D6C2",
    soft: "rgba(255,249,244,0.16)",
  },
  rosewood: {
    primary: "#A34F72",
    secondary: "#C45B85",
    accent: "#E9D6C2",
    soft: "#FCE8EF",
  },
};

const WORDMARK_SIZES: Record<LogoSize, string> = {
  sm: "text-lg tracking-[0.28em]",
  md: "text-2xl tracking-[0.3em]",
  lg: "text-3xl tracking-[0.32em]",
  xl: "text-5xl tracking-[0.34em]",
};

const ICON_SIZES: Record<LogoSize, number> = {
  sm: 28,
  md: 38,
  lg: 52,
  xl: 68,
};

export function LoviqueMonogramSvg({
  tone = "dark",
  size = 40,
  className,
}: {
  tone?: LogoTone;
  size?: number;
  className?: string;
}) {
  const palette = TONE_MAP[tone];
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 96 96"
      fill="none"
      aria-hidden="true"
      className={cn("shrink-0", className)}
    >
      <circle cx="48" cy="48" r="44" stroke={palette.accent} strokeWidth="1.5" />
      <circle
        cx="48"
        cy="48"
        r="39"
        stroke={palette.secondary}
        strokeOpacity="0.45"
        strokeWidth="1"
        strokeDasharray="2 3"
      />
      <path
        d="M31 28V61H49"
        stroke={palette.primary}
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M26 28H36" stroke={palette.secondary} strokeWidth="1.6" strokeLinecap="round" />
      <path d="M49 58V61" stroke={palette.secondary} strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="56" cy="46" r="15.5" stroke={palette.secondary} strokeWidth="2.5" />
      <path
        d="M62 56C65.5 60.5 70 63.2 75 62.5"
        stroke={palette.primary}
        strokeWidth="2.3"
        strokeLinecap="round"
      />
      <circle cx="48" cy="14.5" r="2.1" fill={palette.accent} />
    </svg>
  );
}

export function LoviqueRibbonSvg({
  tone = "dark",
  size = 42,
  className,
}: {
  tone?: LogoTone;
  size?: number;
  className?: string;
}) {
  const palette = TONE_MAP[tone];
  const height = Math.round(size * 0.68);
  return (
    <svg
      width={size}
      height={height}
      viewBox="0 0 96 64"
      fill="none"
      aria-hidden="true"
      className={cn("shrink-0", className)}
    >
      <path
        d="M48 31C42 20 26 12 18 19C12 24 16 34 26 34C35 34 43 32 48 31Z"
        stroke={palette.secondary}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M48 31C54 20 70 12 78 19C84 24 80 34 70 34C61 34 53 32 48 31Z"
        stroke={palette.secondary}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="48" cy="31" r="4.2" fill={palette.soft} stroke={palette.primary} strokeWidth="2" />
      <path
        d="M45 35C41 44 35 51 28 56"
        stroke={palette.primary}
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M51 35C55 44 61 51 68 56"
        stroke={palette.primary}
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <circle cx="48" cy="13" r="1.9" fill={palette.accent} />
    </svg>
  );
}

export function LoviqueLogo({
  variant = "wordmark",
  tone = "dark",
  size = "md",
  showTagline = false,
  className,
}: LoviqueLogoProps) {
  const palette = TONE_MAP[tone];
  const iconPx = ICON_SIZES[size];

  if (variant === "monogram") {
    return (
      <span className={cn("inline-flex items-center", className)} aria-label={BRAND_CONFIG.name}>
        <LoviqueMonogramSvg tone={tone} size={iconPx} />
      </span>
    );
  }

  if (variant === "ribbon") {
    return (
      <span className={cn("inline-flex items-center", className)} aria-label={BRAND_CONFIG.name}>
        <LoviqueRibbonSvg tone={tone} size={iconPx} />
      </span>
    );
  }

  return (
    <span className={cn("inline-flex items-center gap-3 select-none", className)}>
      {variant === "lockup" && <LoviqueRibbonSvg tone={tone} size={Math.round(iconPx * 0.92)} />}
      <span className="flex flex-col items-start leading-none">
        <span
          className={cn("font-brand font-medium uppercase", WORDMARK_SIZES[size])}
          style={{ color: palette.primary }}
        >
          {BRAND_CONFIG.name}
        </span>
        {showTagline && (
          <span
            className="mt-1 text-[10px] tracking-[0.2em] uppercase opacity-80"
            style={{ color: palette.secondary }}
          >
            {BRAND_CONFIG.tagline}
          </span>
        )}
      </span>
    </span>
  );
}
