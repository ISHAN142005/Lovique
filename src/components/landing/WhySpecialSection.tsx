import React from "react";
import { Globe2, HeartHandshake, LockKeyhole, Sparkles } from "lucide-react";
import { EditorialCard, SectionHeading } from "@/components/ui/Primitives";
import { LoviqueLogo, LoviqueMonogramSvg, LoviqueRibbonSvg } from "@/components/brand/LoviqueLogo";

const PILLARS = [
  {
    icon: HeartHandshake,
    title: "Deeply Personal, Never Generic",
    description:
      "Every word, photograph, bloom, and voice note is chosen by you. Whether it's for a partner, crush, best friend, sister, or mom, it feels unmistakably handcrafted.",
  },
  {
    icon: Globe2,
    title: "Instant Delivery Across Any Distance",
    description:
      "Bridge time zones and miles in seconds. Open it on a phone over morning coffee or on a laptop at midnight—no shipping delays, no wilted flowers.",
  },
  {
    icon: LockKeyhole,
    title: "Private & Intimate by Design",
    description:
      "Uploaded photos stay private behind unguessable links. Add an optional password, recipient-name lock screen, or expiration date anytime.",
  },
  {
    icon: Sparkles,
    title: "Re-Openable Forever",
    description:
      "Unlike ephemeral chats that get buried, a LOVIQUE keepsake stays intact so they can revisit your letter, bouquet, and voice note whenever they need a smile.",
  },
];

export function WhySpecialSection() {
  return (
    <section className="py-20 sm:py-28 bg-white/80 border-y border-[#F0D7E1]/70">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <SectionHeading
              align="left"
              eyebrow="Why Digital Gifts Matter"
              title="More thoughtful than a text,"
              accentWord="more lasting than flowers"
              description="Sometimes the most unforgettable gift isn't something shipped in a cardboard box—it's knowing someone sat down and built a quiet little world exclusively for you."
            />

            {/* LOVIQUE Official Brand Identity Showcase Card */}
            <EditorialCard className="p-6 bg-gradient-to-br from-[#FFF9F4] to-[#FCE8EF]/45">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#A34F72] mb-4">
                The LOVIQUE Signature
              </p>
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#EED2DE] pb-4">
                <LoviqueLogo variant="wordmark" tone="dark" size="md" />
                <div className="flex items-center gap-3">
                  <LoviqueMonogramSvg tone="dark" size={38} />
                  <LoviqueRibbonSvg tone="rosewood" size={40} />
                </div>
              </div>
              <p className="mt-3.5 text-xs leading-relaxed text-[#7B616E]">
                Every LOVIQUE keepsake is dressed in editorial typography, soft satin accents,
                and serene choreography—never cluttered, never generic.
              </p>
            </EditorialCard>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <EditorialCard key={pillar.title} className="p-6 sm:p-7">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FCE8EF] text-[#A34F72]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-editorial text-xl font-medium text-[#49343E]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#7B616E]">
                    {pillar.description}
                  </p>
                </EditorialCard>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
