"use client";

import React, { useState } from "react";
import { Sparkles } from "lucide-react";
import { SurprisesExperience } from "@/components/surprises/SurprisesExperience";
import { DelightsExperience } from "@/components/delights/DelightsExperience";
import { Button } from "@/components/ui/Primitives";
import { cn } from "@/lib/utils";
import type { DelightId, GiftProject, InteractiveSurprisesConfig } from "@/types/gift";

const SURPRISE_CARDS: {
  key: keyof InteractiveSurprisesConfig;
  title: string;
  desc: string;
}[] = [
  { key: "complimentJar", title: "Jar of Compliments", desc: "Recipient pulls folded compliment slips from a jar." },
  { key: "openWhenLetters", title: "'Open When...' Letters", desc: "Mini envelopes for moments they miss you or need cheer." },
  { key: "heartSecret", title: "Secret Heart Message", desc: "Tactile silk heart that unlocks a hidden whisper." },
  { key: "scratchReveal", title: "Scratch-to-Reveal Card", desc: "Interactive champagne foil scratch-off surprise." },
  { key: "reasonsList", title: "Reasons You're Special", desc: "Numbered keepsake list of things you appreciate." },
  { key: "fortuneCookie", title: "Digital Fortune Cookie", desc: "Crack open golden cookies for sweet fortunes." },
  { key: "starrySky", title: "Clickable Starry Sky", desc: "Constellation stars holding glowing notes." },
  { key: "butterflyRelease", title: "Butterfly Meadow", desc: "Tap to release pastel butterflies across the card." },
  { key: "bloomingGarden", title: "Virtual Blooming Garden", desc: "Tap seeds to watch illustrated flowers bloom." },
  { key: "countdown", title: "Special Day Countdown", desc: "Live countdown clock to a trip, birthday, or reunion." },
  { key: "dailySurprise", title: "Daily Surprise Note", desc: "Rotates a gentle message each calendar day." },
  { key: "wishWall", title: "Interactive Wish Wall", desc: "Shared pinboard where they can add wishes too." },
  { key: "memoryQuiz", title: "Memory Quiz", desc: "Playful mini quiz celebrating inside jokes & moments." },
  { key: "surprisePhotoReveal", title: "Velvet Photo Reveal", desc: "Hidden keepsake revealed behind a velvet veil." },
  { key: "scavengerHunt", title: "Mini Scavenger Hunt", desc: "Two-step clue progression unlocking a reward." },
];

const DELIGHT_OPTIONS: { id: DelightId; label: string; desc: string }[] = [
  { id: "greeting-card", label: "Folding Greeting Card", desc: "Classic front + inside handwritten card" },
  { id: "virtual-chocolates", label: "Artisanal Chocolate Box", desc: "Clickable pralines with tasting notes" },
  { id: "digital-teddy", label: "Digital Keepsake Bear", desc: "Huggable illustrated plush bear" },
  { id: "birthday-cake", label: "Celebration Cake & Candles", desc: "Tap flames to blow out & make a wish" },
];

export function SurprisesAndDelightsEditor({
  gift,
  onChange,
}: {
  gift: GiftProject;
  onChange: (updater: (prev: GiftProject) => GiftProject) => void;
}) {
  const [preview, setPreview] = useState(false);

  const toggleSurprise = (key: keyof InteractiveSurprisesConfig) => {
    onChange((prev) => ({
      ...prev,
      surprises: {
        ...prev.surprises,
        [key]: {
          ...prev.surprises[key],
          enabled: !prev.surprises[key].enabled,
        },
      },
    }));
  };

  const toggleDelight = (id: DelightId) => {
    onChange((prev) => {
      const exists = prev.delights.enabled.includes(id);
      return {
        ...prev,
        delights: {
          ...prev.delights,
          enabled: exists
            ? prev.delights.enabled.filter((d) => d !== id)
            : [...prev.delights.enabled, id],
        },
      };
    });
  };

  const updateLines = (
    key: "complimentJar" | "reasonsList" | "fortuneCookie" | "starrySky" | "wishWall" | "bloomingGarden" | "dailySurprise",
    field: string,
    raw: string
  ) => {
    const lines = raw
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean);
    onChange((prev) => ({
      ...prev,
      surprises: {
        ...prev.surprises,
        [key]: {
          ...prev.surprises[key],
          [field]: lines,
        },
      },
    }));
  };

  return (
    <div className="space-y-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-editorial text-xl font-medium text-[#49343E]">
            Interactive Surprises & Additional Delights
          </h3>
          <p className="text-xs sm:text-sm text-[#7B616E]">
            Every module is optional—toggle on only the ones that will make them smile, and customize their messages below.
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={() => setPreview((p) => !p)}>
          <Sparkles className="h-3.5 w-3.5" />
          {preview ? "Back to Controls" : "Test Interactive Modules"}
        </Button>
      </div>

      {preview ? (
        <div className="space-y-6 rounded-3xl border border-[#F0D7E1] bg-[#FFF9F4] p-6">
          <SurprisesExperience surprises={gift.surprises} />
          <DelightsExperience delights={gift.delights} />
        </div>
      ) : (
        <>
          {/* 15 Surprise Toggle Chips Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {SURPRISE_CARDS.map((card) => {
              const enabled = gift.surprises[card.key].enabled;
              return (
                <button
                  key={card.key}
                  type="button"
                  onClick={() => toggleSurprise(card.key)}
                  className={cn(
                    "rounded-2xl border p-4 text-left transition-all cursor-pointer",
                    enabled
                      ? "border-[#A34F72] bg-[#FCE8EF]/55 shadow-2xs"
                      : "border-[#F0D7E1] bg-white hover:bg-[#FFF9F4]"
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-medium text-[#49343E]">{card.title}</span>
                    <span
                      className={cn(
                        "rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider",
                        enabled ? "bg-[#63364B] text-[#FFF9F4]" : "bg-[#FFF1E8] text-[#8C624C]"
                      )}
                    >
                      {enabled ? "On" : "Off"}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#7B616E]">{card.desc}</p>
                </button>
              );
            })}
          </div>

          {/* Inline Customizers for Currently Enabled Surprises */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {gift.surprises.complimentJar.enabled && (
              <div className="rounded-3xl border border-[#F0D7E1] bg-white p-4 space-y-2">
                <label className="text-xs font-semibold uppercase tracking-[0.14em] text-[#A34F72]">
                  Compliment Jar Notes (one per line)
                </label>
                <textarea
                  rows={4}
                  defaultValue={gift.surprises.complimentJar.compliments.join("\n")}
                  onBlur={(e) => updateLines("complimentJar", "compliments", e.target.value)}
                  className="w-full rounded-xl border border-[#EED2DE] bg-[#FFF9F4] p-3 text-xs text-[#49343E]"
                />
              </div>
            )}

            {gift.surprises.reasonsList.enabled && (
              <div className="rounded-3xl border border-[#F0D7E1] bg-white p-4 space-y-2">
                <label className="text-xs font-semibold uppercase tracking-[0.14em] text-[#A34F72]">
                  Reasons You&apos;re Appreciated (one per line)
                </label>
                <textarea
                  rows={4}
                  defaultValue={gift.surprises.reasonsList.reasons.join("\n")}
                  onBlur={(e) => updateLines("reasonsList", "reasons", e.target.value)}
                  className="w-full rounded-xl border border-[#EED2DE] bg-[#FFF9F4] p-3 text-xs text-[#49343E]"
                />
              </div>
            )}

            {gift.surprises.heartSecret.enabled && (
              <div className="rounded-3xl border border-[#F0D7E1] bg-white p-4 space-y-2">
                <label className="text-xs font-semibold uppercase tracking-[0.14em] text-[#A34F72]">
                  Secret Heart Message
                </label>
                <textarea
                  rows={3}
                  value={gift.surprises.heartSecret.secretMessage}
                  onChange={(e) =>
                    onChange((prev) => ({
                      ...prev,
                      surprises: {
                        ...prev.surprises,
                        heartSecret: { ...prev.surprises.heartSecret, secretMessage: e.target.value },
                      },
                    }))
                  }
                  className="w-full rounded-xl border border-[#EED2DE] bg-[#FFF9F4] p-3 text-xs text-[#49343E]"
                />
              </div>
            )}

            {gift.surprises.scratchReveal.enabled && (
              <div className="rounded-3xl border border-[#F0D7E1] bg-white p-4 space-y-2">
                <label className="text-xs font-semibold uppercase tracking-[0.14em] text-[#A34F72]">
                  Scratch-Off Hidden Reward
                </label>
                <textarea
                  rows={3}
                  value={gift.surprises.scratchReveal.hiddenMessage}
                  onChange={(e) =>
                    onChange((prev) => ({
                      ...prev,
                      surprises: {
                        ...prev.surprises,
                        scratchReveal: { ...prev.surprises.scratchReveal, hiddenMessage: e.target.value },
                      },
                    }))
                  }
                  className="w-full rounded-xl border border-[#EED2DE] bg-[#FFF9F4] p-3 text-xs text-[#49343E]"
                />
              </div>
            )}

            {gift.surprises.countdown.enabled && (
              <div className="rounded-3xl border border-[#F0D7E1] bg-white p-4 space-y-2">
                <label className="text-xs font-semibold uppercase tracking-[0.14em] text-[#A34F72]">
                  Countdown Target Date & Label
                </label>
                <input
                  type="text"
                  value={gift.surprises.countdown.label}
                  onChange={(e) =>
                    onChange((prev) => ({
                      ...prev,
                      surprises: {
                        ...prev.surprises,
                        countdown: { ...prev.surprises.countdown, label: e.target.value },
                      },
                    }))
                  }
                  className="w-full rounded-xl border border-[#EED2DE] bg-[#FFF9F4] px-3 py-2 text-xs text-[#49343E]"
                />
                <input
                  type="date"
                  value={gift.surprises.countdown.targetDate}
                  onChange={(e) =>
                    onChange((prev) => ({
                      ...prev,
                      surprises: {
                        ...prev.surprises,
                        countdown: { ...prev.surprises.countdown, targetDate: e.target.value },
                      },
                    }))
                  }
                  className="w-full rounded-xl border border-[#EED2DE] bg-[#FFF9F4] px-3 py-2 text-xs text-[#49343E]"
                />
              </div>
            )}

            {gift.surprises.starrySky.enabled && (
              <div className="rounded-3xl border border-[#F0D7E1] bg-white p-4 space-y-2">
                <label className="text-xs font-semibold uppercase tracking-[0.14em] text-[#A34F72]">
                  Starry Sky Constellation Notes (one per star)
                </label>
                <textarea
                  rows={3}
                  defaultValue={gift.surprises.starrySky.starMessages.join("\n")}
                  onBlur={(e) => updateLines("starrySky", "starMessages", e.target.value)}
                  className="w-full rounded-xl border border-[#EED2DE] bg-[#FFF9F4] p-3 text-xs text-[#49343E]"
                />
              </div>
            )}
          </div>

          {/* Additional Delights */}
          <div className="rounded-3xl border border-[#F0D7E1] bg-[#FFF9F4]/70 p-5 space-y-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A34F72]">
                Additional Creative Delights
              </span>
              <p className="text-xs text-[#7B616E] mt-0.5">
                Charming finishing touches that never overwhelm the main experience.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {DELIGHT_OPTIONS.map((d) => {
                const active = gift.delights.enabled.includes(d.id);
                return (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => toggleDelight(d.id)}
                    className={cn(
                      "rounded-2xl border p-3.5 text-left transition-all cursor-pointer",
                      active
                        ? "border-[#A34F72] bg-white shadow-xs"
                        : "border-[#F0D7E1] bg-white/60 hover:bg-white"
                    )}
                  >
                    <p className="text-xs font-semibold text-[#49343E]">{d.label}</p>
                    <p className="mt-1 text-[11px] text-[#7B616E]">{d.desc}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
