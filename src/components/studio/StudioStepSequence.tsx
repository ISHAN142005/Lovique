"use client";

import React from "react";
import { ArrowDown, ArrowUp, GripVertical } from "lucide-react";
import type { ExperienceSectionId, GiftProject } from "@/types/gift";

const SECTION_LABELS: Record<ExperienceSectionId, { title: string; detail: string }> = {
  bouquet: { title: "Virtual Bouquet", detail: "Your custom floral arrangement & card" },
  photos: { title: "Photo Gallery", detail: "Uploaded photographs, polaroids & captions" },
  letter: { title: "Wax-Sealed Letter", detail: "Personal stationery message & voice note" },
  "gift-boxes": { title: "Wrapped Gift Boxes", detail: "Clickable ribbon-wrapped surprises" },
  timeline: { title: "Memory Timeline", detail: "Chronological dates & shared milestones" },
  surprises: { title: "Interactive Surprises", detail: "Compliment jar, scratch card, stars & more" },
  delights: { title: "Additional Delights", detail: "Chocolates, greeting card, cake & teddy" },
};

export function StudioStepSequence({
  gift,
  onChange,
}: {
  gift: GiftProject;
  onChange: (updater: (prev: GiftProject) => GiftProject) => void;
}) {
  const move = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= gift.sectionOrder.length) return;
    onChange((prev) => {
      const next = [...prev.sectionOrder];
      const [item] = next.splice(index, 1);
      next.splice(target, 0, item);
      return { ...prev, sectionOrder: next };
    });
  };

  return (
    <div className="space-y-4">
      <div>
        <h3 className="font-editorial text-xl font-medium text-[#49343E]">
          Choreograph the Reveal Sequence
        </h3>
        <p className="mt-1 text-xs sm:text-sm text-[#7B616E]">
          Decide the exact order in which chapters unfold after your recipient opens the gift.
        </p>
      </div>

      <div className="space-y-2.5">
        {gift.sectionOrder.map((secId, index) => {
          const meta = SECTION_LABELS[secId];
          return (
            <div
              key={secId}
              className="flex items-center justify-between gap-3 rounded-2xl border border-[#F0D7E1] bg-white px-4 py-3"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FCE8EF] text-xs font-semibold text-[#A34F72]">
                  {index + 1}
                </span>
                <GripVertical className="h-4 w-4 text-[#C9A8B8]" />
                <div>
                  <p className="text-sm font-medium text-[#49343E]">{meta.title}</p>
                  <p className="text-xs text-[#7B616E]">{meta.detail}</p>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={index === 0}
                  onClick={() => move(index, -1)}
                  aria-label={`Move ${meta.title} up`}
                  className="rounded-full border border-[#EED2DE] bg-[#FFF9F4] p-1.5 text-[#63364B] hover:bg-[#FCE8EF] disabled:opacity-35 cursor-pointer"
                >
                  <ArrowUp className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  disabled={index === gift.sectionOrder.length - 1}
                  onClick={() => move(index, 1)}
                  aria-label={`Move ${meta.title} down`}
                  className="rounded-full border border-[#EED2DE] bg-[#FFF9F4] p-1.5 text-[#63364B] hover:bg-[#FCE8EF] disabled:opacity-35 cursor-pointer"
                >
                  <ArrowDown className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
