"use client";

import React from "react";
import {
  CalendarHeart,
  Check,
  Gift,
  Heart,
  MailOpen,
  Flower2,
  Sparkles,
} from "lucide-react";
import { OCCASION_OPTIONS, RELATIONSHIP_OPTIONS } from "@/lib/giftDefaults";
import type { GiftProject, OccasionId, RelationshipId } from "@/types/gift";
import { cn } from "@/lib/utils";

interface StepProps {
  gift: GiftProject;
  onChange: (updater: (prev: GiftProject) => GiftProject) => void;
}

export function StepOccasion({ gift, onChange }: StepProps) {
  const selectOccasion = (id: OccasionId) => {
    const opt = OCCASION_OPTIONS.find((o) => o.id === id);
    onChange((prev) => ({
      ...prev,
      occasion: id,
      recipient: {
        ...prev.recipient,
        greeting:
          !prev.recipient.greeting ||
          OCCASION_OPTIONS.some((o) => o.suggestedGreeting === prev.recipient.greeting)
            ? opt?.suggestedGreeting ?? prev.recipient.greeting
            : prev.recipient.greeting,
      },
    }));
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#A34F72]">
          Step 1 of 6
        </p>
        <h2 className="mt-1 font-editorial text-2xl sm:text-3xl font-medium text-[#49343E]">
          What moment are we celebrating?
        </h2>
        <p className="mt-2 text-sm text-[#7B616E]">
          Choose an occasion to tailor the gentle greeting suggestions—you can edit every single word later.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {OCCASION_OPTIONS.map((opt) => {
          const selected = gift.occasion === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => selectOccasion(opt.id)}
              className={cn(
                "group relative rounded-3xl border p-5 text-left transition-all cursor-pointer",
                selected
                  ? "border-[#A34F72] bg-[#FCE8EF]/55 shadow-lovique ring-1 ring-[#A34F72]/30"
                  : "border-[#F0D7E1] bg-white hover:border-[#DFB3C7] hover:bg-[#FFF9F4]"
              )}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-editorial text-lg font-medium text-[#49343E]">
                    {opt.label}
                  </h3>
                  <p className="mt-1 text-xs text-[#7B616E]">{opt.tagline}</p>
                </div>
                <span
                  className={cn(
                    "flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors",
                    selected
                      ? "bg-[#63364B] border-[#63364B] text-[#FFF9F4]"
                      : "border-[#E9D6C2] bg-[#FFF9F4]"
                  )}
                >
                  {selected && <Check className="h-3.5 w-3.5" />}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {gift.occasion === "custom" && (
        <div className="rounded-3xl border border-[#EED2DE] bg-white p-5">
          <label
            htmlFor="custom-occasion-input"
            className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#A34F72]"
          >
            Name Your Occasion
          </label>
          <input
            id="custom-occasion-input"
            type="text"
            value={gift.customOccasion ?? ""}
            onChange={(e) =>
              onChange((prev) => ({ ...prev, customOccasion: e.target.value }))
            }
            placeholder="e.g., First Apartment, Graduation Day, Thinking of You..."
            className="mt-2 w-full rounded-2xl border border-[#EED2DE] bg-[#FFF9F4] px-4 py-3 text-sm text-[#49343E] placeholder:text-[#A48A95] focus:border-[#A34F72] focus:outline-none focus:ring-2 focus:ring-[#F5C6D8]"
          />
        </div>
      )}
    </div>
  );
}

export function StepRelationship({ gift, onChange }: StepProps) {
  const selectRel = (id: RelationshipId) => {
    onChange((prev) => ({ ...prev, relationship: id }));
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#A34F72]">
          Step 2 of 6
        </p>
        <h2 className="mt-1 font-editorial text-2xl sm:text-3xl font-medium text-[#49343E]">
          Who is this little world for?
        </h2>
        <p className="mt-2 text-sm text-[#7B616E]">
          LOVIQUE celebrates every kind of bond—partners, crushes, best friends, sisters, mothers, and loved ones.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {RELATIONSHIP_OPTIONS.map((opt) => {
          const selected = gift.relationship === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => selectRel(opt.id)}
              className={cn(
                "rounded-3xl border p-5 text-left transition-all cursor-pointer",
                selected
                  ? "border-[#A34F72] bg-[#FCE8EF]/60 shadow-lovique ring-1 ring-[#A34F72]/30"
                  : "border-[#F0D7E1] bg-white hover:border-[#DFB3C7] hover:bg-[#FFF9F4]"
              )}
            >
              <div className="flex items-center justify-between">
                <div
                  className={cn(
                    "flex h-9 w-9 items-center justify-center rounded-2xl",
                    selected ? "bg-[#63364B] text-[#FFF9F4]" : "bg-[#FCE8EF] text-[#A34F72]"
                  )}
                >
                  <Heart className="h-4 w-4" />
                </div>
                {selected && (
                  <span className="text-[11px] font-medium text-[#A34F72]">Selected</span>
                )}
              </div>
              <h3 className="mt-4 font-editorial text-lg font-medium text-[#49343E]">
                {opt.label}
              </h3>
              <p className="mt-1 text-xs text-[#7B616E]">{opt.vibe}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function StepRecipientDetails({ gift, onChange }: StepProps) {
  const updateRecipient = <K extends keyof GiftProject["recipient"]>(
    key: K,
    value: GiftProject["recipient"][K]
  ) => {
    onChange((prev) => ({
      ...prev,
      recipient: { ...prev.recipient, [key]: value },
    }));
  };

  return (
    <div className="space-y-7">
      <div>
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#A34F72]">
          Step 3 of 6
        </p>
        <h2 className="mt-1 font-editorial text-2xl sm:text-3xl font-medium text-[#49343E]">
          Personalize the names & welcome
        </h2>
        <p className="mt-2 text-sm text-[#7B616E]">
          These details appear during the magical opening welcome scene and closing keepsake signature.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="rounded-3xl border border-[#F0D7E1] bg-white p-5 space-y-4">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#A34F72]">
            <Sparkles className="h-3.5 w-3.5" /> Recipient & Sender
          </div>

          <div>
            <label htmlFor="recipient-name" className="block text-xs font-medium text-[#63364B]">
              Recipient&apos;s Name <span className="text-[#C45B85]">*</span>
            </label>
            <input
              id="recipient-name"
              type="text"
              required
              value={gift.recipient.name}
              onChange={(e) => updateRecipient("name", e.target.value)}
              placeholder="e.g., Clara, Maya, Alex..."
              className="mt-1.5 w-full rounded-2xl border border-[#EED2DE] bg-[#FFF9F4] px-4 py-2.5 text-sm text-[#49343E] focus:border-[#A34F72] focus:outline-none focus:ring-2 focus:ring-[#F5C6D8]"
            />
          </div>

          <div>
            <label htmlFor="recipient-nickname" className="block text-xs font-medium text-[#63364B]">
              Optional Nickname / Pet Name
            </label>
            <input
              id="recipient-nickname"
              type="text"
              value={gift.recipient.nickname ?? ""}
              onChange={(e) => updateRecipient("nickname", e.target.value)}
              placeholder="e.g., Sunshine, Bestie, My Love (optional)"
              className="mt-1.5 w-full rounded-2xl border border-[#EED2DE] bg-[#FFF9F4] px-4 py-2.5 text-sm text-[#49343E] focus:border-[#A34F72] focus:outline-none focus:ring-2 focus:ring-[#F5C6D8]"
            />
          </div>

          <div>
            <label htmlFor="sender-name" className="block text-xs font-medium text-[#63364B]">
              Your Name (Sender) <span className="text-[#C45B85]">*</span>
            </label>
            <input
              id="sender-name"
              type="text"
              required
              value={gift.recipient.senderName}
              onChange={(e) => {
                const name = e.target.value;
                onChange((prev) => ({
                  ...prev,
                  recipient: { ...prev.recipient, senderName: name },
                  letter: {
                    ...prev.letter,
                    signature: prev.letter.signature || name,
                  },
                }));
              }}
              placeholder="e.g., Julian, Priya..."
              className="mt-1.5 w-full rounded-2xl border border-[#EED2DE] bg-[#FFF9F4] px-4 py-2.5 text-sm text-[#49343E] focus:border-[#A34F72] focus:outline-none focus:ring-2 focus:ring-[#F5C6D8]"
            />
          </div>

          <div>
            <label htmlFor="occasion-date" className="block text-xs font-medium text-[#63364B]">
              Occasion Date
            </label>
            <div className="relative mt-1.5">
              <input
                id="occasion-date"
                type="date"
                value={gift.recipient.occasionDate ?? ""}
                onChange={(e) => updateRecipient("occasionDate", e.target.value)}
                className="w-full rounded-2xl border border-[#EED2DE] bg-[#FFF9F4] px-4 py-2.5 text-sm text-[#49343E] focus:border-[#A34F72] focus:outline-none focus:ring-2 focus:ring-[#F5C6D8]"
              />
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-[#F0D7E1] bg-white p-5 space-y-4">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#A34F72]">
            <CalendarHeart className="h-3.5 w-3.5" /> Greeting & Opening Reveal
          </div>

          <div>
            <label htmlFor="personal-greeting" className="block text-xs font-medium text-[#63364B]">
              Personal Opening Greeting
            </label>
            <textarea
              id="personal-greeting"
              rows={3}
              value={gift.recipient.greeting}
              onChange={(e) => updateRecipient("greeting", e.target.value)}
              placeholder="Write a warm welcome message that greets them when the surprise opens..."
              className="mt-1.5 w-full rounded-2xl border border-[#EED2DE] bg-[#FFF9F4] px-4 py-2.5 text-sm leading-relaxed text-[#49343E] focus:border-[#A34F72] focus:outline-none focus:ring-2 focus:ring-[#F5C6D8]"
            />
          </div>

          <div>
            <label htmlFor="closing-message" className="block text-xs font-medium text-[#63364B]">
              Final Scene Closing Note
            </label>
            <textarea
              id="closing-message"
              rows={2}
              value={gift.recipient.closingMessage}
              onChange={(e) => updateRecipient("closingMessage", e.target.value)}
              className="mt-1.5 w-full rounded-2xl border border-[#EED2DE] bg-[#FFF9F4] px-4 py-2.5 text-sm leading-relaxed text-[#49343E] focus:border-[#A34F72] focus:outline-none focus:ring-2 focus:ring-[#F5C6D8]"
            />
          </div>

          <div>
            <span className="block text-xs font-medium text-[#63364B] mb-2">
              Opening Scene Interactive Centerpiece
            </span>
            <div className="grid grid-cols-3 gap-2.5">
              {[
                { id: "envelope" as const, label: "Wax Envelope", icon: MailOpen },
                { id: "gift-box" as const, label: "Silk Gift Box", icon: Gift },
                { id: "bouquet" as const, label: "Blooming Bouquet", icon: Flower2 },
              ].map((opt) => {
                const Icon = opt.icon;
                const active = gift.openingStyle === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onChange((prev) => ({ ...prev, openingStyle: opt.id }))}
                    className={cn(
                      "flex flex-col items-center gap-1.5 rounded-2xl border p-3 text-xs font-medium transition-all cursor-pointer",
                      active
                        ? "border-[#A34F72] bg-[#FCE8EF]/70 text-[#63364B]"
                        : "border-[#F0D7E1] bg-[#FFF9F4] text-[#7B616E] hover:border-[#DFB3C7]"
                    )}
                  >
                    <Icon className="h-4 w-4 text-[#A34F72]" />
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Live Welcome Preview Snippet */}
      <div className="rounded-3xl border border-[#E9D6C2] bg-gradient-to-br from-[#FFF9F4] to-[#FCE8EF]/55 p-6 text-center">
        <p className="text-[11px] uppercase tracking-[0.22em] text-[#A34F72]">
          Welcome Scene Preview
        </p>
        <p className="mt-3 font-editorial text-2xl sm:text-3xl text-[#49343E]">
          Hey,{" "}
          <span className="font-brand italic text-[#A34F72]">
            {gift.recipient.nickname || gift.recipient.name || "Someone Special"}
          </span>
          ...
        </p>
        <p className="mt-1.5 text-sm text-[#7B616E]">
          {gift.recipient.senderName
            ? `${gift.recipient.senderName} has made a little something for you.`
            : "Someone has made a little something for you."}
        </p>
      </div>
    </div>
  );
}
