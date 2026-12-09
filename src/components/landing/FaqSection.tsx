"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, Sparkles } from "lucide-react";
import { EditorialCard, LinkButton, SectionHeading } from "@/components/ui/Primitives";
import { SatinBow } from "@/components/decorations/FloralElements";
import { cn } from "@/lib/utils";

const FAQS = [
  {
    q: "Will my recipient see any editing buttons or dashboard clutter?",
    a: "Never. Your published shareable link opens a serene, dedicated recipient storybook completely separated from the creator studio. Only you can edit, unpublish, or delete your gift from your Creator Dashboard.",
  },
  {
    q: "Are the photos and voice notes I upload kept private?",
    a: "Yes. Every uploaded photo and voice note is private by default and served only for the gift it belongs to through an unguessable share identifier. You can also add a gift password, a recipient name lock screen, or an expiration date, and delete any upload or gift at any time.",
  },
  {
    q: "How does it look on a mobile phone when shared over WhatsApp?",
    a: "LOVIQUE is designed mobile-first because most gifts are opened from a messaging app. Animations stay crisp and smooth, audio never autoplays unexpectedly, reduced-motion preferences are honored, and recipients can skip any transition whenever they wish.",
  },
  {
    q: "Do I have to include every single module?",
    a: "Not at all! Every module—bouquet, photo gallery, love letter, wrapped gift boxes, timeline, music, and all 15+ interactive surprises—is independently configurable. Include as few or as many as feel right.",
  },
  {
    q: "Can I make a LOVIQUE gift for a best friend, mom, sister, or boyfriend?",
    a: "Of course. While our default atelier style is romantic and feminine, you can select any occasion (Birthday, Friendship, Congratulations, Apology, Just Because, Custom) and any relationship, and customize the theme colors and copy freely.",
  },
];

export function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 sm:py-28 bg-white/80 border-t border-[#F0D7E1]/70">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Questions & Care"
          title="Everything you need to know,"
          accentWord="before you begin"
        />

        <div className="mt-12 space-y-3.5">
          {FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.q}
                className="rounded-3xl border border-[#F0D7E1] bg-white px-6 py-5 shadow-2xs transition-colors hover:border-[#E2B5C8]"
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="font-editorial text-lg font-medium text-[#49343E]">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={cn(
                      "h-5 w-5 shrink-0 text-[#A34F72] transition-transform duration-200",
                      isOpen && "rotate-180"
                    )}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <p className="pt-3.5 text-sm leading-relaxed text-[#7B616E]">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Closing Editorial CTA Card */}
        <EditorialCard className="mt-16 overflow-hidden bg-gradient-to-br from-[#63364B] via-[#743F57] to-[#8C4967] border-[#63364B] p-8 sm:p-12 text-center text-[#FFF9F4] relative">
          <div className="mx-auto mb-4 flex justify-center">
            <SatinBow color="#F5C6D8" accent="#FCE8EF" size={56} />
          </div>
          <h2 className="font-editorial text-3xl sm:text-4xl font-medium leading-tight">
            Ready to craft a little world{" "}
            <span className="font-brand italic font-normal text-[#F5C6D8]">
              made just for them?
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm sm:text-base text-[#FCE8EF]/90 leading-relaxed">
            Start with a bouquet, a single heartfelt letter, or a full interactive keepsake.
            Save drafts anytime and publish when it feels perfect.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <LinkButton
              href="/create"
              variant="champagne"
              size="lg"
              className="w-full sm:w-auto bg-[#FFF9F4] text-[#63364B] hover:bg-[#FCE8EF] border-transparent"
            >
              <Sparkles className="h-4 w-4 text-[#A34F72]" />
              Create Something Magical
              <ArrowRight className="h-4 w-4" />
            </LinkButton>
            <LinkButton
              href="/demo"
              variant="ghost"
              size="lg"
              className="w-full sm:w-auto text-[#FFF9F4] border border-[#FFF9F4]/30 hover:bg-white/10"
            >
              Explore Live Demo Gift
            </LinkButton>
          </div>
        </EditorialCard>
      </div>
    </section>
  );
}
