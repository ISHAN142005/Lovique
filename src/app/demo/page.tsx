import React from "react";
import Link from "next/link";
import { Sparkles } from "lucide-react";
import { RecipientExperience } from "@/components/recipient/RecipientExperience";
import { CURATED_DEMO_GIFT } from "@/lib/giftDefaults";

export const metadata = {
  title: "Live Demo Gift Experience",
  description:
    "Experience a complete interactive LOVIQUE digital gift—bouquet, wax-sealed letter, polaroids, gift boxes, timeline, and surprises.",
};

export default function DemoGiftPage() {
  return (
    <div className="relative">
      {/* Discreet Live Demo Banner (never shown on real /g/[slug] recipient links) */}
      <div className="fixed bottom-4 right-4 z-40 flex items-center gap-2 rounded-full border border-[#E5C1D2] bg-white/95 backdrop-blur-md px-3.5 py-2 shadow-lovique text-xs">
        <span className="h-2 w-2 rounded-full bg-[#C45B85]" />
        <span className="text-[#7B616E] hidden sm:inline">Live Demo Experience</span>
        <Link
          href="/create"
          className="inline-flex items-center gap-1 rounded-full bg-[#63364B] px-3 py-1 font-medium text-[#FFF9F4] hover:bg-[#7A425C]"
        >
          <Sparkles className="h-3 w-3" /> Make Your Own
        </Link>
      </div>

      <RecipientExperience gift={CURATED_DEMO_GIFT} />
    </div>
  );
}
