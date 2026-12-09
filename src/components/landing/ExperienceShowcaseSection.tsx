"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Camera,
  Flower2,
  Gift,
  Heart,
  MailOpen,
  Music,
  Sparkles,
} from "lucide-react";
import { EditorialCard, LinkButton, PillBadge, SectionHeading } from "@/components/ui/Primitives";
import { SatinBow, WaxSeal } from "@/components/decorations/FloralElements";
import { cn } from "@/lib/utils";

const EXPERIENCES = [
  {
    id: "bouquet",
    label: "Virtual Bouquet",
    icon: Flower2,
    eyebrow: "Hand-Arranged Digital Floristry",
    title: "Choose every stem, wrap, foliage & satin ribbon",
    description:
      "Compose roses, tulips, peonies, lilies, sunflowers, cherry blossoms, orchids, and baby's breath—wrapped in blush silk, linen, or velvet with a personal bouquet card.",
    highlights: ["14 illustrated botanical stems", "6 wrapping papers & satin ribbons", "Animated petal reveal"],
  },
  {
    id: "letter",
    label: "Wax-Sealed Letter",
    icon: MailOpen,
    eyebrow: "Heirloom Stationery",
    title: "Letters that unfold from an animated envelope",
    description:
      "Write from the heart on cotton ivory, petal vellum, or vintage parchment. Choose handwritten calligraphy, break a custom wax seal, and attach a voice note.",
    highlights: ["5 stationery textures & envelopes", "Custom monogram wax seal", "Optional voice note attachment"],
  },
  {
    id: "gallery",
    label: "Photo Memories",
    icon: Camera,
    eyebrow: "Scrapbook & Polaroids",
    title: "Turn favorite photos into a private keepsake wall",
    description:
      "Upload cherished photographs with dates and captions. Present them as tilted polaroids, a cinema film-strip, an editorial collage, or a fullscreen memory gallery.",
    highlights: ["Private-by-default uploads", "4 curated gallery layouts", "Fullscreen lightbox viewer"],
  },
  {
    id: "boxes",
    label: "Wrapped Gift Boxes",
    icon: Gift,
    eyebrow: "Interactive Unwrapping",
    title: "Untie satin ribbons to reveal hidden surprises",
    description:
      "Pack multiple wrapped gift boxes filled with compliments, secret notes, cherished photographs, mini bouquet messages, or voice recordings—each opening with confetti petals.",
    highlights: ["Ribbon-untying animation", "Unlimited custom gift boxes", "Reorderable reveal sequence"],
  },
  {
    id: "surprises",
    label: "Delight Modules",
    icon: Sparkles,
    eyebrow: "15+ Optional Surprises",
    title: "Add scratch cards, compliment jars & starlit skies",
    description:
      "Layer in 'Open when you miss me' envelopes, a scratch-to-reveal message, a digital fortune cookie, a memory quiz, a blooming garden, or a clickable starry sky.",
    highlights: ["Independently toggleable modules", "Gentle user-controlled music", "Mobile-first touch delight"],
  },
] as const;

type ExperienceId = (typeof EXPERIENCES)[number]["id"];

export function ExperienceShowcaseSection() {
  const [active, setActive] = useState<ExperienceId>("bouquet");
  const current = EXPERIENCES.find((e) => e.id === active) ?? EXPERIENCES[0];

  return (
    <section id="experiences" className="py-20 sm:py-28 bg-atelier-paper">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Explore Gifting Experiences"
          title="Every piece of the surprise,"
          accentWord="thoughtfully composed"
          description="Mix and match only the modules that fit your story—whether it's romantic, warm for a best friend, or heartfelt for family."
        />

        {/* Pill Tabs */}
        <div
          className="mt-10 flex flex-wrap items-center justify-center gap-2.5"
          role="tablist"
          aria-label="Gifting experience modules"
        >
          {EXPERIENCES.map((item) => {
            const Icon = item.icon;
            const isSelected = item.id === active;
            return (
              <button
                key={item.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setActive(item.id)}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-medium transition-all cursor-pointer",
                  isSelected
                    ? "bg-[#63364B] text-[#FFF9F4] border-[#63364B] shadow-lovique"
                    : "bg-white/90 text-[#63364B] border-[#EED2DE] hover:bg-[#FCE8EF]/70"
                )}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Active Module Stage */}
        <div className="mt-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
            >
              <EditorialCard className="overflow-hidden p-6 sm:p-10 lg:p-12">
                <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
                  <div className="lg:col-span-6 space-y-5">
                    <PillBadge variant="champagne">{current.eyebrow}</PillBadge>
                    <h3 className="font-editorial text-2xl sm:text-3xl font-medium leading-snug text-[#49343E]">
                      {current.title}
                    </h3>
                    <p className="text-sm sm:text-base leading-relaxed text-[#7B616E]">
                      {current.description}
                    </p>
                    <ul className="space-y-2.5 pt-1">
                      {current.highlights.map((h) => (
                        <li key={h} className="flex items-center gap-2.5 text-sm text-[#49343E]">
                          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#FCE8EF] text-[#A34F72]">
                            <Heart className="h-3 w-3 fill-current" />
                          </span>
                          {h}
                        </li>
                      ))}
                    </ul>
                    <div className="pt-3 flex flex-wrap gap-3">
                      <LinkButton href="/create" variant="primary" size="md">
                        Try in Gift Studio
                      </LinkButton>
                      <LinkButton href="/demo" variant="outline" size="md">
                        Preview Live Demo
                      </LinkButton>
                    </div>
                  </div>

                  {/* Interactive Visual Preview Card */}
                  <div className="lg:col-span-6">
                    <div className="relative rounded-[26px] border border-[#F0D7E1] bg-gradient-to-br from-[#FFF9F4] via-[#FCE8EF]/45 to-[#E9DDF8]/35 p-6 sm:p-8 min-h-[290px] flex items-center justify-center">
                      {current.id === "bouquet" && (
                        <div className="text-center space-y-4">
                          <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-full bg-white shadow-lovique border border-[#F3D7E2]">
                            <Flower2 className="h-12 w-12 text-[#C45B85]" />
                          </div>
                          <div className="flex flex-wrap justify-center gap-2">
                            {["Blush Rose", "Cream Tulip", "Lavender Orchid", "Baby's Breath"].map((tag) => (
                              <span
                                key={tag}
                                className="rounded-full bg-white/95 border border-[#EED2DE] px-3 py-1 text-xs text-[#63364B]"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                          <p className="font-handwritten text-2xl text-[#A34F72]">
                            Wrapped in blush silk & rosewood ribbon
                          </p>
                        </div>
                      )}

                      {current.id === "letter" && (
                        <div className="w-full max-w-sm rounded-2xl bg-cotton-stationery border border-[#E9D6C2] p-6 shadow-lovique text-left relative">
                          <div className="absolute -top-5 -right-4">
                            <WaxSeal size={50} monogram="LQ" />
                          </div>
                          <p className="font-handwritten text-2xl text-[#A34F72]">My dearest Maya,</p>
                          <p className="mt-2 font-brand italic text-base leading-relaxed text-[#49343E]">
                            &ldquo;I wanted to gather a quiet little corner of the internet just to
                            remind you how brightly you light up every ordinary Tuesday.&rdquo;
                          </p>
                          <div className="mt-4 flex items-center justify-between border-t border-[#E9D6C2]/60 pt-3">
                            <span className="font-handwritten text-xl text-[#63364B]">Always yours, Leo</span>
                            <span className="inline-flex items-center gap-1 rounded-full bg-[#FCE8EF] px-2.5 py-1 text-[11px] text-[#A34F72]">
                              <Music className="h-3 w-3" /> 0:42 Voice Note
                            </span>
                          </div>
                        </div>
                      )}

                      {current.id === "gallery" && (
                        <div className="flex items-center justify-center gap-4">
                          <div className="-rotate-4 rounded-xl bg-white p-3 pb-7 shadow-polaroid border border-[#EFE2D5] w-40">
                            <div className="h-28 rounded-md bg-gradient-to-br from-[#F5C6D8] via-[#FCE8EF] to-[#FFF1E8] flex items-center justify-center">
                              <Camera className="h-7 w-7 text-[#A34F72]/70" />
                            </div>
                            <p className="mt-2.5 text-center font-handwritten text-lg text-[#49343E]">
                              Golden Hour Walk
                            </p>
                          </div>
                          <div className="rotate-3 rounded-xl bg-white p-3 pb-7 shadow-polaroid border border-[#EFE2D5] w-40">
                            <div className="h-28 rounded-md bg-gradient-to-br from-[#E9DDF8] via-[#FCE8EF] to-[#F5C6D8] flex items-center justify-center">
                              <Heart className="h-7 w-7 text-[#A34F72]/70" />
                            </div>
                            <p className="mt-2.5 text-center font-handwritten text-lg text-[#49343E]">
                              Coffee & Rain
                            </p>
                          </div>
                        </div>
                      )}

                      {current.id === "boxes" && (
                        <div className="grid grid-cols-3 gap-4 w-full max-w-md">
                          {[
                            { label: "Box I", color: "#F5C6D8", note: "A Secret" },
                            { label: "Box II", color: "#E9D6C2", note: "Memory" },
                            { label: "Box III", color: "#E9DDF8", note: "Voice Note" },
                          ].map((box) => (
                            <div
                              key={box.label}
                              className="flex flex-col items-center rounded-2xl bg-white p-4 shadow-lovique border border-[#F0D7E1]"
                            >
                              <SatinBow size={36} />
                              <div
                                className="mt-2 h-14 w-16 rounded-xl border border-white/70 flex items-center justify-center text-xs font-medium text-[#63364B]"
                                style={{ backgroundColor: box.color }}
                              >
                                {box.label}
                              </div>
                              <span className="mt-2 text-[11px] text-[#7B616E]">{box.note}</span>
                            </div>
                          ))}
                        </div>
                      )}

                      {current.id === "surprises" && (
                        <div className="grid grid-cols-2 gap-3 w-full max-w-md">
                          {[
                            "Jar of Compliments",
                            "Open When You Miss Me",
                            "Scratch-to-Reveal Card",
                            "Clickable Starry Sky",
                          ].map((title) => (
                            <div
                              key={title}
                              className="rounded-2xl bg-white/95 border border-[#F0D7E1] p-4 shadow-xs"
                            >
                              <Sparkles className="h-4 w-4 text-[#C45B85]" />
                              <p className="mt-2 font-editorial text-sm font-medium text-[#49343E]">
                                {title}
                              </p>
                              <p className="mt-0.5 text-[11px] text-[#7B616E]">Tap to interact</p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </EditorialCard>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
