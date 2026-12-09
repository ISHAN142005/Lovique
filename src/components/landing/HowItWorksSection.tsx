"use client";

import React from "react";
import { motion } from "framer-motion";
import { Flower2, Gift, Lock, Send } from "lucide-react";
import { EditorialCard, SectionHeading } from "@/components/ui/Primitives";
import { PearlDivider } from "@/components/decorations/FloralElements";

const STEPS = [
  {
    number: "01",
    icon: Gift,
    title: "Choose Occasion & Mood",
    description:
      "Select a birthday, anniversary, friendship, long-distance note, or 'just because'—then pick from 7 editorial themes or craft your own palette.",
  },
  {
    number: "02",
    icon: Flower2,
    title: "Arrange, Write & Record",
    description:
      "Build a custom floral bouquet, upload cherished photos, seal a handwritten letter in wax, wrap surprise boxes, and add music or a voice note.",
  },
  {
    number: "03",
    icon: Lock,
    title: "Preview & Protect",
    description:
      "Walk through the full recipient choreography on mobile or desktop. Add an optional password, name lock, or expiration date before publishing.",
  },
  {
    number: "04",
    icon: Send,
    title: "Send One Magical Link",
    description:
      "Share their private LOVIQUE link via WhatsApp, text, or QR. They open a serene, distraction-free storybook made exclusively for them.",
  },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-20 sm:py-28 bg-white/75 border-y border-[#F0D7E1]/70">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="How LOVIQUE Works"
          title="From heartfelt thought to"
          accentWord="keepsake"
          description="No design skills or code needed. Our guided atelier turns your memories, words, and favorite blooms into an interactive story in four effortless steps."
        />

        <PearlDivider className="mt-6 mb-12" />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
              >
                <EditorialCard className="h-full p-7 hover:-translate-y-1 hover:border-[#E5B7CB]">
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FCE8EF] text-[#A34F72]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-brand text-3xl font-light text-[#E9D6C2]">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="mt-6 font-editorial text-xl font-medium text-[#49343E]">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#7B616E]">
                    {step.description}
                  </p>
                </EditorialCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
