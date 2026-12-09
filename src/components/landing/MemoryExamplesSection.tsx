"use client";

import React from "react";
import { motion } from "framer-motion";
import { CalendarHeart, MapPin, Sparkles } from "lucide-react";
import { EditorialCard, PillBadge, SectionHeading } from "@/components/ui/Primitives";
import { SatinBow } from "@/components/decorations/FloralElements";

const MEMORY_CARDS = [
  {
    date: "October 14",
    place: "Corner Bakery",
    caption: "The rainy afternoon we talked until they stacked the chairs.",
    tilt: "-rotate-2",
    gradient: "from-[#F8C8DC] via-[#FCE8EF] to-[#FFF1E8]",
    stamp: "FIRST COFFEE",
  },
  {
    date: "February 02",
    place: "Botanical Conservatory",
    caption: "You paused by every single orchid—still my favorite photograph.",
    tilt: "rotate-2",
    gradient: "from-[#E9DDF8] via-[#FCE8EF] to-[#F5C6D8]",
    stamp: "KEEPSAKE",
  },
  {
    date: "July 21",
    place: "Rooftop Sunset",
    caption: "Two sparklers, warm summer air, and a promise to celebrate every little win.",
    tilt: "-rotate-1",
    gradient: "from-[#FFF1E8] via-[#F5C6D8]/75 to-[#E9D6C2]",
    stamp: "FAVORITE DAY",
  },
];

export function MemoryExamplesSection() {
  return (
    <section id="memories" className="py-20 sm:py-28 bg-atelier-paper overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Personalized Memory Examples"
          title="A scrapbook & timeline"
          accentWord="made to keep"
          description="Present your photos as polaroids, film strips, or chronological milestones—every snapshot paired with dates, captions, and heartfelt notes."
        />

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3 items-start">
          {MEMORY_CARDS.map((card, idx) => (
            <motion.div
              key={card.stamp}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: idx * 0.1 }}
              className={`mx-auto w-full max-w-sm ${card.tilt} hover:rotate-0 transition-transform duration-300`}
            >
              <div className="rounded-[24px] bg-white p-4 pb-6 shadow-polaroid border border-[#EFE1D6] relative">
                {/* Decorative washi tape accent */}
                <div
                  className="mx-auto -mt-7 mb-3 h-5 w-24 rounded-sm bg-[#F5C6D8]/70 border border-white/60 shadow-2xs"
                  aria-hidden="true"
                />
                {/* Artistic keepsake frame */}
                <div
                  className={`relative h-56 rounded-2xl bg-gradient-to-br ${card.gradient} p-5 flex flex-col justify-between overflow-hidden`}
                >
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-white/85 px-3 py-1 text-[10px] font-semibold tracking-[0.18em] text-[#63364B]">
                      {card.stamp}
                    </span>
                    <Sparkles className="h-4 w-4 text-[#A34F72]" />
                  </div>
                  <div className="rounded-2xl bg-white/75 backdrop-blur-xs p-3.5 border border-white/80">
                    <div className="flex items-center justify-between text-[11px] text-[#7B616E]">
                      <span className="inline-flex items-center gap-1">
                        <CalendarHeart className="h-3.5 w-3.5 text-[#A34F72]" />
                        {card.date}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3 w-3 text-[#A34F72]" />
                        {card.place}
                      </span>
                    </div>
                  </div>
                </div>
                <p className="mt-5 px-2 font-handwritten text-2xl leading-snug text-[#49343E] text-center">
                  {card.caption}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mini Timeline Strip Preview */}
        <EditorialCard className="mt-14 p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <SatinBow size={48} />
            <div>
              <PillBadge variant="lavender" className="mb-1.5">
                Interactive Timeline
              </PillBadge>
              <h3 className="font-editorial text-xl text-[#49343E]">
                Chronicle your story from the very first hello
              </h3>
              <p className="text-sm text-[#7B616E] mt-1">
                Add first meetings, funny incidents, achievements, and favorite dates—each with optional photographs.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs text-[#A34F72] shrink-0">
            <span className="rounded-full bg-[#FCE8EF] px-3 py-1.5 font-medium">Chapter I</span>
            <span className="h-px w-6 bg-[#E9D6C2]" />
            <span className="rounded-full bg-[#FFF1E8] px-3 py-1.5 font-medium">Chapter II</span>
            <span className="h-px w-6 bg-[#E9D6C2]" />
            <span className="rounded-full bg-[#EFE7FA] px-3 py-1.5 font-medium">Chapter III</span>
          </div>
        </EditorialCard>
      </div>
    </section>
  );
}
