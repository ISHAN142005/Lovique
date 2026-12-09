"use client";

import React from "react";
import { Check, Palette, Sparkles } from "lucide-react";
import { THEME_PRESETS, THEME_PRESET_LIST, resolveTheme } from "@/lib/themes";
import type { CustomThemeColors, GiftProject, ThemeConfig, ThemePresetId } from "@/types/gift";
import { cn } from "@/lib/utils";

const DECORATION_OPTIONS: { id: ThemeConfig["decorations"]; label: string }[] = [
  { id: "petals", label: "Rose Petals" },
  { id: "sparkles", label: "Tiny Sparkles" },
  { id: "pearls", label: "Luminous Pearls" },
  { id: "butterflies", label: "Pastel Butterflies" },
  { id: "hearts", label: "Floating Hearts" },
  { id: "minimal", label: "Minimal Serenity" },
];

const TRANSITION_OPTIONS: { id: ThemeConfig["transitionStyle"]; label: string }[] = [
  { id: "graceful", label: "Graceful Silk" },
  { id: "dreamy", label: "Dreamy Drift" },
  { id: "editorial", label: "Editorial Crisp" },
  { id: "playful", label: "Playful Spring" },
];

const CURATED_CUSTOM_SWATCHES: { name: string; colors: CustomThemeColors }[] = [
  {
    name: "Rose Champagne",
    colors: {
      background: "#FFF9F4",
      surface: "#FFFFFF",
      accent: "#F5C6D8",
      accentDeep: "#A34F72",
      text: "#49343E",
      mutedText: "#7B616E",
      border: "#F0D7E1",
      ribbon: "#C45B85",
    },
  },
  {
    name: "Lilac Mist",
    colors: {
      background: "#FAF7FE",
      surface: "#FFFFFF",
      accent: "#E3D4F8",
      accentDeep: "#6D468A",
      text: "#3E314A",
      mutedText: "#716180",
      border: "#E1D3F2",
      ribbon: "#9A67BD",
    },
  },
  {
    name: "Peach Blossom",
    colors: {
      background: "#FFF8F2",
      surface: "#FFFFFF",
      accent: "#FAD7C8",
      accentDeep: "#B55D54",
      text: "#4A3533",
      mutedText: "#7D6260",
      border: "#F2D7CC",
      ribbon: "#C97268",
    },
  },
  {
    name: "Sage Botanical",
    colors: {
      background: "#FAFBF8",
      surface: "#FFFFFF",
      accent: "#DCE7DA",
      accentDeep: "#4E6E58",
      text: "#323F36",
      mutedText: "#637368",
      border: "#D8E4D6",
      ribbon: "#A34F72",
    },
  },
];

interface StudioStepThemeProps {
  gift: GiftProject;
  onChange: (updater: (prev: GiftProject) => GiftProject) => void;
}

export function StudioStepTheme({ gift, onChange }: StudioStepThemeProps) {
  const resolved = resolveTheme(gift.theme);

  const selectPreset = (presetId: ThemePresetId) => {
    const def = THEME_PRESETS[presetId];
    onChange((prev) => ({
      ...prev,
      theme: {
        ...prev.theme,
        preset: presetId,
        decorations: def.defaultDecorations,
        transitionStyle: def.defaultTransition,
        customColors:
          presetId === "custom"
            ? prev.theme.customColors ?? { ...THEME_PRESETS["dreamy-pink"].colors }
            : prev.theme.customColors,
      },
    }));
  };

  const updateCustomColor = (key: keyof CustomThemeColors, value: string) => {
    onChange((prev) => ({
      ...prev,
      theme: {
        ...prev.theme,
        preset: "custom",
        customColors: {
          ...(prev.theme.customColors ?? THEME_PRESETS["dreamy-pink"].colors),
          [key]: value,
        },
      },
    }));
  };

  return (
    <div className="space-y-7">
      <div>
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#A34F72]">
          Step 4 of 6
        </p>
        <h2 className="mt-1 font-editorial text-2xl sm:text-3xl font-medium text-[#49343E]">
          Choose the atmosphere & visual theme
        </h2>
        <p className="mt-2 text-sm text-[#7B616E]">
          Each preset harmonizes backgrounds, typography, cards, envelope styling, bouquet presentation, and drifting accents.
        </p>
      </div>

      {/* 8 Presets Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {THEME_PRESET_LIST.map((preset) => {
          const selected = gift.theme.preset === preset.id;
          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => selectPreset(preset.id)}
              className={cn(
                "group rounded-3xl border p-4 text-left transition-all cursor-pointer",
                selected
                  ? "border-[#A34F72] bg-[#FCE8EF]/45 shadow-lovique ring-1 ring-[#A34F72]/30"
                  : "border-[#F0D7E1] bg-white hover:border-[#DFB3C7]"
              )}
            >
              <div
                className="h-16 w-full rounded-2xl border border-white/70 shadow-inner relative overflow-hidden"
                style={{ background: preset.swatchGradient }}
              >
                {selected && (
                  <span className="absolute right-2.5 top-2.5 flex h-6 w-6 items-center justify-center rounded-full bg-[#63364B] text-[#FFF9F4]">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                )}
              </div>
              <h3 className="mt-3.5 font-editorial text-lg font-medium text-[#49343E]">
                {preset.name}
              </h3>
              <p className="text-[11px] uppercase tracking-[0.14em] text-[#A34F72]">
                {preset.tagline}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#7B616E]">
                {preset.description}
              </p>
            </button>
          );
        })}
      </div>

      {/* Controlled Custom Theme Palette Editor */}
      {gift.theme.preset === "custom" && (
        <div className="rounded-3xl border border-[#EED2DE] bg-white p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#A34F72]">
              <Palette className="h-4 w-4" /> Custom Palette Editor
            </div>
            <div className="flex flex-wrap gap-2">
              {CURATED_CUSTOM_SWATCHES.map((sw) => (
                <button
                  key={sw.name}
                  type="button"
                  onClick={() =>
                    onChange((prev) => ({
                      ...prev,
                      theme: { ...prev.theme, preset: "custom", customColors: { ...sw.colors } },
                    }))
                  }
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#EED2DE] bg-[#FFF9F4] px-3 py-1 text-xs text-[#63364B] hover:bg-[#FCE8EF] cursor-pointer"
                >
                  <span
                    className="h-3 w-3 rounded-full border border-white"
                    style={{ backgroundColor: sw.colors.accentDeep }}
                  />
                  {sw.name}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {(
              [
                { key: "background", label: "Canvas Paper" },
                { key: "accent", label: "Soft Blush Accent" },
                { key: "accentDeep", label: "Editorial Highlight" },
                { key: "ribbon", label: "Satin Ribbon" },
              ] as const
            ).map((item) => (
              <label
                key={item.key}
                className="flex items-center justify-between rounded-2xl border border-[#F0D7E1] bg-[#FFF9F4] px-3.5 py-2.5 text-xs font-medium text-[#49343E]"
              >
                <span>{item.label}</span>
                <input
                  type="color"
                  value={resolved.resolvedColors[item.key]}
                  onChange={(e) => updateCustomColor(item.key, e.target.value)}
                  className="h-7 w-9 cursor-pointer rounded-md border-0 bg-transparent"
                />
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Atmosphere Details + Live Mini Theme Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 rounded-3xl border border-[#F0D7E1] bg-white p-5 space-y-5">
          <div>
            <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#A34F72] mb-2.5">
              Floating Decorative Elements
            </span>
            <div className="flex flex-wrap gap-2">
              {DECORATION_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() =>
                    onChange((prev) => ({
                      ...prev,
                      theme: { ...prev.theme, decorations: opt.id },
                    }))
                  }
                  className={cn(
                    "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all cursor-pointer",
                    gift.theme.decorations === opt.id
                      ? "bg-[#63364B] text-[#FFF9F4] border-[#63364B]"
                      : "bg-[#FFF9F4] text-[#63364B] border-[#EED2DE] hover:bg-[#FCE8EF]"
                  )}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#A34F72] mb-2.5">
              Motion & Transition Mood
            </span>
            <div className="flex flex-wrap gap-2">
              {TRANSITION_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() =>
                    onChange((prev) => ({
                      ...prev,
                      theme: { ...prev.theme, transitionStyle: opt.id },
                    }))
                  }
                  className={cn(
                    "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all cursor-pointer",
                    gift.theme.transitionStyle === opt.id
                      ? "bg-[#63364B] text-[#FFF9F4] border-[#63364B]"
                      : "bg-[#FFF9F4] text-[#63364B] border-[#EED2DE] hover:bg-[#FCE8EF]"
                  )}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Live Atmosphere Card */}
        <div
          className="lg:col-span-5 rounded-3xl border p-6 flex flex-col justify-between transition-colors"
          style={{
            backgroundColor: resolved.resolvedColors.background,
            borderColor: resolved.resolvedColors.border,
            color: resolved.resolvedColors.text,
          }}
        >
          <div className="flex items-center justify-between">
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em]"
              style={{
                backgroundColor: resolved.resolvedColors.accent,
                color: resolved.resolvedColors.accentDeep,
              }}
            >
              <Sparkles className="h-3 w-3" /> {resolved.name}
            </span>
            <span
              className="h-3 w-3 rounded-full"
              style={{ backgroundColor: resolved.resolvedColors.ribbon }}
            />
          </div>

          <div
            className="my-4 rounded-2xl p-4 border"
            style={{
              backgroundColor: resolved.resolvedColors.surface,
              borderColor: resolved.resolvedColors.border,
            }}
          >
            <p
              className="font-editorial text-xl"
              style={{ color: resolved.resolvedColors.text }}
            >
              For {gift.recipient.name || "Clara"}
            </p>
            <p
              className="mt-1 text-xs leading-relaxed"
              style={{ color: resolved.resolvedColors.mutedText }}
            >
              {gift.recipient.greeting || "A little world made with love."}
            </p>
          </div>

          <p className="text-[11px]" style={{ color: resolved.resolvedColors.mutedText }}>
            Decorations: <strong className="capitalize">{gift.theme.decorations}</strong> · Motion:{" "}
            <strong className="capitalize">{gift.theme.transitionStyle}</strong>
          </p>
        </div>
      </div>
    </div>
  );
}
