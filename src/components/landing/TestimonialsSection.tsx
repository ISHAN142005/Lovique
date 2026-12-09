import React from "react";
import { Quote } from "lucide-react";
import { EditorialCard, PillBadge, SectionHeading } from "@/components/ui/Primitives";

const DEMO_TESTIMONIALS = [
  {
    quote:
      "When the wax seal popped open and the bouquet unfolded with his voice note playing softly, I actually teared up. It felt like holding a real scrapbook made just for me.",
    author: "Elena R.",
    occasion: "Long-Distance Anniversary",
    tag: "Illustrative Demo Story",
  },
  {
    quote:
      "I made a Pastel Wonderland gift for my best friend's birthday with a jar of 12 compliments and our college polaroids. She sent me five voice memos screaming about it.",
    author: "Priya K.",
    occasion: "Best Friend Birthday",
    tag: "Illustrative Demo Story",
  },
  {
    quote:
      "I'm not artistic at all, yet the step-by-step studio helped me build something that looked like a luxury Parisian stationery boutique in fifteen minutes.",
    author: "Daniel M.",
    occasion: "Just Because Surprise",
    tag: "Illustrative Demo Story",
  },
];

export function TestimonialsSection() {
  return (
    <section className="py-20 sm:py-28 bg-atelier-paper">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Sample Reactions · Demo Content"
          title="The reaction you're"
          accentWord="hoping for"
          description="Below are illustrative demo examples showing the kinds of reactions and occasions LOVIQUE is crafted to inspire."
        />

        <div className="mt-4 flex justify-center">
          <PillBadge variant="champagne">
            Clearly Marked Demo Content — Illustrative Examples
          </PillBadge>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {DEMO_TESTIMONIALS.map((item) => (
            <EditorialCard key={item.author} className="p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <Quote className="h-6 w-6 text-[#EFA7C5]" />
                  <span className="rounded-full bg-[#FFF1E8] border border-[#E9D6C2] px-2.5 py-0.5 text-[10px] uppercase tracking-[0.14em] text-[#8C624C]">
                    {item.tag}
                  </span>
                </div>
                <p className="font-brand italic text-lg leading-relaxed text-[#49343E]">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>
              <div className="mt-6 border-t border-[#F0D7E1] pt-4 flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-[#63364B]">{item.author}</p>
                  <p className="text-xs text-[#7B616E]">{item.occasion}</p>
                </div>
                <span className="h-2 w-2 rounded-full bg-[#F5C6D8]" aria-hidden="true" />
              </div>
            </EditorialCard>
          ))}
        </div>
      </div>
    </section>
  );
}
