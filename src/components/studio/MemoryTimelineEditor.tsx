"use client";

import React from "react";
import { nanoid } from "nanoid";
import { ArrowDown, ArrowUp, Plus, Trash2, Upload } from "lucide-react";
import { Button } from "@/components/ui/Primitives";
import { uploadPrivateMedia, validateImageFile } from "@/lib/mediaValidation";
import type { GiftProject, MemoryTimelineItem } from "@/types/gift";

const CATEGORIES: { id: MemoryTimelineItem["category"]; label: string }[] = [
  { id: "first-meeting", label: "First Meeting" },
  { id: "first-conversation", label: "First Conversation" },
  { id: "special-date", label: "Special Date" },
  { id: "milestone", label: "Milestone" },
  { id: "funny-moment", label: "Funny Incident" },
  { id: "achievement", label: "Achievement" },
  { id: "favorite-memory", label: "Favorite Memory" },
];

export function MemoryTimelineEditor({
  gift,
  onChange,
}: {
  gift: GiftProject;
  onChange: (updater: (prev: GiftProject) => GiftProject) => void;
}) {
  const addMemory = () => {
    const item: MemoryTimelineItem = {
      id: `mem_${nanoid(6)}`,
      date: "Special Day",
      category: "favorite-memory",
      heading: "Another unforgettable moment",
      description: "Tell the story of what happened and why you still smile remembering it.",
      order: gift.timeline.length,
    };
    onChange((prev) => ({ ...prev, timeline: [...prev.timeline, item] }));
  };

  const updateItem = (id: string, patch: Partial<MemoryTimelineItem>) => {
    onChange((prev) => ({
      ...prev,
      timeline: prev.timeline.map((m) => (m.id === id ? { ...m, ...patch } : m)),
    }));
  };

  const removeItem = (id: string) => {
    onChange((prev) => ({
      ...prev,
      timeline: prev.timeline.filter((m) => m.id !== id).map((m, i) => ({ ...m, order: i })),
    }));
  };

  const moveItem = (idx: number, delta: -1 | 1) => {
    const target = idx + delta;
    if (target < 0 || target >= gift.timeline.length) return;
    onChange((prev) => {
      const next = [...prev.timeline];
      const [moved] = next.splice(idx, 1);
      next.splice(target, 0, moved);
      return { ...prev, timeline: next.map((m, i) => ({ ...m, order: i })) };
    });
  };

  const attachPhoto = async (id: string, file?: File) => {
    if (!file) return;
    const check = validateImageFile(file);
    if (!check.valid) return;
    const uploaded = await uploadPrivateMedia(file, gift.id, "image", file.name);
    updateItem(id, { photoUrl: uploaded.url });
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-editorial text-xl font-medium text-[#49343E]">
            Interactive Memory Timeline
          </h3>
          <p className="text-xs sm:text-sm text-[#7B616E]">
            Chronicle special dates, first conversations, funny incidents, and proud milestones in order.
          </p>
        </div>
        <Button variant="primary" size="sm" onClick={addMemory}>
          <Plus className="h-3.5 w-3.5" /> Add Memory
        </Button>
      </div>

      {gift.timeline.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-[#E5C5D4] bg-[#FFF9F4] p-8 text-center text-sm text-[#7B616E]">
          No timeline memories added yet. Click &ldquo;Add Memory&rdquo; to begin your story.
        </div>
      ) : (
        <div className="space-y-4">
          {gift.timeline.map((item, idx) => (
            <div
              key={item.id}
              className="rounded-3xl border border-[#F0D7E1] bg-white p-5 space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A34F72]">
                  Chapter {idx + 1}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => moveItem(idx, -1)}
                    aria-label="Move memory up"
                    className="rounded-full border border-[#EED2DE] p-1.5 text-[#63364B] disabled:opacity-35 cursor-pointer"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === gift.timeline.length - 1}
                    onClick={() => moveItem(idx, 1)}
                    aria-label="Move memory down"
                    className="rounded-full border border-[#EED2DE] p-1.5 text-[#63364B] disabled:opacity-35 cursor-pointer"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    aria-label="Delete memory"
                    className="rounded-full border border-[#F0D7E1] p-1.5 text-[#A34F72] hover:bg-[#FCE8EF] cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <input
                  type="text"
                  value={item.date}
                  onChange={(e) => updateItem(item.id, { date: e.target.value })}
                  placeholder="Date (e.g., Oct 14, 2025)"
                  className="rounded-xl border border-[#EED2DE] bg-[#FFF9F4] px-3 py-2 text-xs sm:text-sm text-[#49343E]"
                />
                <select
                  value={item.category}
                  onChange={(e) =>
                    updateItem(item.id, { category: e.target.value as MemoryTimelineItem["category"] })
                  }
                  className="rounded-xl border border-[#EED2DE] bg-[#FFF9F4] px-3 py-2 text-xs sm:text-sm text-[#49343E]"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.label}
                    </option>
                  ))}
                </select>
                <label className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-dashed border-[#DFB3C7] bg-[#FFF9F4] px-3 py-2 text-xs text-[#63364B] hover:bg-[#FCE8EF]/60 cursor-pointer">
                  <Upload className="h-3.5 w-3.5" />
                  {item.photoUrl ? "Replace photo" : "Optional photo"}
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      attachPhoto(item.id, e.target.files?.[0]);
                      e.target.value = "";
                    }}
                  />
                </label>
              </div>

              <input
                type="text"
                value={item.heading}
                onChange={(e) => updateItem(item.id, { heading: e.target.value })}
                placeholder="Memory headline..."
                className="w-full rounded-xl border border-[#EED2DE] bg-[#FFF9F4] px-3.5 py-2 text-sm text-[#49343E]"
              />
              <textarea
                rows={2}
                value={item.description}
                onChange={(e) => updateItem(item.id, { description: e.target.value })}
                placeholder="Share the story behind this memory..."
                className="w-full rounded-xl border border-[#EED2DE] bg-[#FFF9F4] px-3.5 py-2 text-xs sm:text-sm text-[#49343E]"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
