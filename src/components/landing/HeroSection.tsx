"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Play, ShieldCheck, Sparkles, Wand2 } from "lucide-react";
import { FloatingPetals, HeroAtelierIllustration } from "@/components/decorations/FloralElements";
import { LinkButton, PillBadge } from "@/components/ui/Primitives";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-atelier-paper pt-12 pb-20 sm:pt-16 sm:pb-28 lg:pt-20 lg:pb-32">
      <FloatingPetals density="soft" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Left editorial column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 text-center lg:text-left"
          >
            <PillBadge variant="blush" className="mb-6">
              <Sparkles className="h-3.5 w-3.5 text-[#A34F72]" />
              Bespoke Digital Gifting Atelier
            </PillBadge>

            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[56px] font-medium leading-[1.09] tracking-[-0.015em] text-[#49343E]">
              A Little World Made Just For{" "}
              <span className="font-brand italic font-normal text-[#A34F72]">
                Someone Special.
              </span>
            </h1>

            <p className="mt-6 max-w-xl mx-auto lg:mx-0 text-base sm:text-lg leading-relaxed text-[#7B616E]">
              Design an unforgettable interactive surprise in minutes—complete with hand-arranged
              virtual bouquets, wax-sealed love letters, polaroid memories, voice notes, and
              ribbon-wrapped gift boxes delivered through one private shareable link.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-9 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
              <LinkButton href="/create" variant="primary" size="lg" className="w-full sm:w-auto">
                <Wand2 className="h-4 w-4" />
                Create Something Magical
                <ArrowRight className="h-4 w-4" />
              </LinkButton>
              <LinkButton href="/#how-it-works" variant="outline" size="lg" className="w-full sm:w-auto">
                See How It Works
              </LinkButton>
            </div>

            {/* Secondary quick link to live recipient experience */}
            <div className="mt-5 flex items-center justify-center lg:justify-start">
              <LinkButton href="/demo" variant="ghost" size="sm" className="text-[#A34F72]">
                <Play className="h-3.5 w-3.5 fill-current" />
                Open a Live Sample Gift Experience
              </LinkButton>
            </div>

            {/* Subtle atelier craftsmanship assurances */}
            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-[#EED2DE] pt-7 max-w-lg mx-auto lg:mx-0 text-left">
              <div>
                <p className="font-brand text-2xl font-semibold text-[#63364B]">15+</p>
                <p className="text-xs text-[#7B616E]">Interactive surprise modules</p>
              </div>
              <div>
                <p className="font-brand text-2xl font-semibold text-[#63364B]">7 Themes</p>
                <p className="text-xs text-[#7B616E]">Plus custom palette editor</p>
              </div>
              <div>
                <p className="inline-flex items-center gap-1 font-brand text-2xl font-semibold text-[#63364B]">
                  <ShieldCheck className="h-5 w-5 text-[#A34F72]" /> Private
                </p>
                <p className="text-xs text-[#7B616E]">Unguessable link & optional lock</p>
              </div>
            </div>
          </motion.div>

          {/* Right bespoke illustration column */}
          <div className="lg:col-span-6">
            <HeroAtelierIllustration />
          </div>
        </div>
      </div>
    </section>
  );
}
