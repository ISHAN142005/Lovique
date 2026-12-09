"use client";

import React from "react";
import { motion } from "framer-motion";
import { CalendarHeart, Heart, Laugh, Sparkles, Star, Trophy } from "lucide-react";
import type { MemoryTimelineItem } from "@/types/gift";

const CATEGORY_META: Record<
  MemoryTimelineItem["category"],
  { label: string; icon: React.ComponentType<{ className?: string }> }
> = {
  "first-meeting": { label: "First Meeting", icon: Sparkles },
  "first-conversation": { label: "First Conversation", icon: Heart },
  milestone: { label: "Milestone", icon: Star },
  "funny-moment": { label: "Funny Moment", icon: Laugh },
  achievement: { label: "Achievement", icon: Trophy },
  "favorite-memory": { label: "Favorite Memory", icon: CalendarHeart },
  "special-date": { label: "Special Date", icon: CalendarHeart },
};

export function MemoryTimelineView({ items }: { items: MemoryTimelineItem[] }) {
  const sorted = [...items].sort((a, b) => a.order - b.order);
  if (sorted.length === 0) return null;

  return (
    <div className="relative mx-auto max-w-3xl pl-8 sm:pl-10">
      {/* Vertical satin rosewood line */}
      <div
        className="absolute left-3 sm:left-4 top-3 bottom-3 w-px bg-gradient-to-b from-[#E9D6C2] via-[#EFA7C5] to-[#E9D6C2]"
        aria-hidden="true"
      />

      <div className="space-y-8">
        {sorted.map((item, idx) => {
          const meta = CATEGORY_META[item.category] ?? CATEGORY_META["favorite-memory"];
          const Icon = meta.icon;
          return (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              className="relative rounded-[26px] border border-[#F0D7E1] bg-white/95 p-5 sm:p-6 shadow-lovique"
            >
              {/* Pearl Node */}
              <span
                className="absolute -left-[29px] sm:-left-[34px] top-6 flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#E9D6C2] bg-[#FCE8EF] text-[#A34F72] shadow-xs"
                aria-hidden="true"
              >
                <Icon className="h-3 w-3" />
              </span>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FCE8EF] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#A34F72]">
                  {meta.label}
                </span>
                {item.date && (
                  <span className="text-xs font-medium text-[#7B616E]">{item.date}</span>
                )}
              </div>

              <h4 className="mt-3 font-editorial text-xl sm:text-2xl font-medium text-[#49343E]">
                {item.heading}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-[#7B616E] whitespace-pre-line">
                {item.description}
              </p>

              {item.photoUrl && (
                <div className="mt-4 overflow-hidden rounded-2xl border border-[#F0D7E1] max-h-64">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.photoUrl}
                    alt={item.heading}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              )}
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}
