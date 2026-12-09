"use client";

import React, { useState } from "react";
import {
  CalendarClock,
  Check,
  Copy,
  ExternalLink,
  Eye,
  Lock,
  Save,
  Send,
  Share2,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { Button, PillBadge } from "@/components/ui/Primitives";
import { getShareUrl } from "@/lib/utils";
import type { GiftProject } from "@/types/gift";

interface StudioStepReviewProps {
  gift: GiftProject;
  onChange: (updater: (prev: GiftProject) => GiftProject) => void;
  onSaveDraft: () => Promise<void>;
  onPublish: () => Promise<void>;
  onOpenPreview: () => void;
  saving: boolean;
  publishing: boolean;
  storageMode: "supabase" | "local-server" | "ephemeral-tmp" | "browser-only";
}

export function StudioStepReview({
  gift,
  onChange,
  onSaveDraft,
  onPublish,
  onOpenPreview,
  saving,
  publishing,
  storageMode,
}: StudioStepReviewProps) {
  const [copied, setCopied] = useState(false);

  const shareUrl = getShareUrl(gift.slug);
  const enabledSurprisesCount = Object.values(gift.surprises).filter((s) => s.enabled).length;
  const totalFlowers = gift.bouquet.flowers.reduce((sum, f) => sum + f.count, 0);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback
    }
  };

  const shareViaWhatsApp = () => {
    const text = `I made a little LOVIQUE surprise just for you${
      gift.recipient.name ? `, ${gift.recipient.name}` : ""
    }: ${shareUrl}`;
    if (typeof navigator !== "undefined" && navigator.share) {
      navigator.share({ title: "A LOVIQUE Gift For You", text, url: shareUrl }).catch(() => {
        window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
      });
    } else {
      window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <div className="space-y-7">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#A34F72]">
            Step 6 of 6 · Final Review
          </p>
          <h2 className="mt-1 font-editorial text-2xl sm:text-3xl font-medium text-[#49343E]">
            Seal, protect & publish your gift
          </h2>
          <p className="mt-2 text-sm text-[#7B616E]">
            Review every included keepsake, add optional privacy locks, and generate your unguessable shareable link.
          </p>
        </div>
        <Button variant="secondary" size="md" onClick={onOpenPreview}>
          <Eye className="h-4 w-4" />
          Preview Recipient View
        </Button>
      </div>

      {/* Summary Checklist Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-3xl border border-[#F0D7E1] bg-white p-5">
          <p className="text-[11px] uppercase tracking-[0.16em] text-[#A34F72]">Recipient</p>
          <p className="mt-1.5 font-editorial text-xl text-[#49343E]">
            {gift.recipient.name || "Not named yet"}
          </p>
          <p className="text-xs text-[#7B616E] mt-0.5">
            From {gift.recipient.senderName || "You"} ·{" "}
            <span className="capitalize">
              {gift.occasion === "custom" ? gift.customOccasion || "Custom" : gift.occasion.replace("-", " ")}
            </span>
          </p>
        </div>

        <div className="rounded-3xl border border-[#F0D7E1] bg-white p-5">
          <p className="text-[11px] uppercase tracking-[0.16em] text-[#A34F72]">Included Craft</p>
          <ul className="mt-2 space-y-1 text-xs text-[#49343E]">
            <li>{gift.bouquet.enabled ? `Bouquet: ${totalFlowers} stems` : "Bouquet hidden"}</li>
            <li>{gift.gallery.enabled ? `Photos: ${gift.gallery.photos.length} uploaded` : "Gallery hidden"}</li>
            <li>{gift.letter.enabled ? "Wax-sealed letter ready" : "Letter hidden"}</li>
          </ul>
        </div>

        <div className="rounded-3xl border border-[#F0D7E1] bg-white p-5">
          <p className="text-[11px] uppercase tracking-[0.16em] text-[#A34F72]">Interactive Magic</p>
          <ul className="mt-2 space-y-1 text-xs text-[#49343E]">
            <li>{gift.giftBoxes.length} wrapped gift boxes</li>
            <li>{gift.timeline.length} timeline memories</li>
            <li>{enabledSurprisesCount} interactive surprise modules</li>
          </ul>
        </div>
      </div>

      {/* Privacy & Access Controls */}
      <div className="rounded-3xl border border-[#F0D7E1] bg-white p-6 space-y-5">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#A34F72]">
            <ShieldCheck className="h-4 w-4" /> Privacy & Access Controls
          </div>
          <PillBadge variant="champagne">Unguessable 16-char Share ID</PillBadge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Password Lock */}
          <div className="rounded-2xl border border-[#F0D7E1] bg-[#FFF9F4] p-4 space-y-3">
            <label className="flex items-center justify-between cursor-pointer">
              <span className="inline-flex items-center gap-2 text-sm font-medium text-[#49343E]">
                <Lock className="h-4 w-4 text-[#A34F72]" /> Password Lock
              </span>
              <input
                type="checkbox"
                checked={gift.privacy.passwordProtected}
                onChange={(e) =>
                  onChange((prev) => ({
                    ...prev,
                    privacy: { ...prev.privacy, passwordProtected: e.target.checked },
                  }))
                }
                className="h-4 w-4 accent-[#63364B]"
              />
            </label>
            <p className="text-xs text-[#7B616E]">
              Require a secret word or date before the gift unfolds.
            </p>
            {gift.privacy.passwordProtected && (
              <input
                type="password"
                value={gift.privacy.pendingPassword ?? ""}
                onChange={(e) =>
                  onChange((prev) => ({
                    ...prev,
                    privacy: { ...prev.privacy, pendingPassword: e.target.value },
                  }))
                }
                placeholder={
                  gift.privacy.passwordHash
                    ? "Leave blank to keep existing password"
                    : "Enter a secret passphrase..."
                }
                className="w-full rounded-xl border border-[#EED2DE] bg-white px-3 py-2 text-xs text-[#49343E] focus:border-[#A34F72] focus:outline-none"
              />
            )}
          </div>

          {/* Recipient Name Lock */}
          <div className="rounded-2xl border border-[#F0D7E1] bg-[#FFF9F4] p-4 space-y-3">
            <label className="flex items-center justify-between cursor-pointer">
              <span className="inline-flex items-center gap-2 text-sm font-medium text-[#49343E]">
                <UserCheck className="h-4 w-4 text-[#A34F72]" /> Name Lock Screen
              </span>
              <input
                type="checkbox"
                checked={gift.privacy.recipientNameLock}
                onChange={(e) =>
                  onChange((prev) => ({
                    ...prev,
                    privacy: { ...prev.privacy, recipientNameLock: e.target.checked },
                  }))
                }
                className="h-4 w-4 accent-[#63364B]"
              />
            </label>
            <p className="text-xs text-[#7B616E]">
              Ask the recipient to type their first name to confirm the gift is for them.
            </p>
            {gift.privacy.recipientNameLock && (
              <input
                type="text"
                value={gift.privacy.recipientNameHint ?? ""}
                onChange={(e) =>
                  onChange((prev) => ({
                    ...prev,
                    privacy: { ...prev.privacy, recipientNameHint: e.target.value },
                  }))
                }
                placeholder="Optional gentle hint (e.g., What I call you)"
                className="w-full rounded-xl border border-[#EED2DE] bg-white px-3 py-2 text-xs text-[#49343E] focus:border-[#A34F72] focus:outline-none"
              />
            )}
          </div>

          {/* Expiration Date */}
          <div className="rounded-2xl border border-[#F0D7E1] bg-[#FFF9F4] p-4 space-y-3">
            <span className="inline-flex items-center gap-2 text-sm font-medium text-[#49343E]">
              <CalendarClock className="h-4 w-4 text-[#A34F72]" /> Optional Expiration
            </span>
            <p className="text-xs text-[#7B616E]">
              Automatically close the public link after a chosen date.
            </p>
            <input
              type="date"
              value={gift.privacy.expiresAt ? gift.privacy.expiresAt.slice(0, 10) : ""}
              onChange={(e) =>
                onChange((prev) => ({
                  ...prev,
                  privacy: {
                    ...prev.privacy,
                    expiresAt: e.target.value ? `${e.target.value}T23:59:59.000Z` : null,
                  },
                }))
              }
              className="w-full rounded-xl border border-[#EED2DE] bg-white px-3 py-2 text-xs text-[#49343E] focus:border-[#A34F72] focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Published Link Banner */}
      {gift.status === "published" && (
        <div className="rounded-3xl border border-[#D8B4C6] bg-gradient-to-br from-[#FCE8EF]/75 to-[#FFF9F4] p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A34F72]">
                Your Gift Is Published & Ready
              </p>
              <p className="mt-1 text-sm text-[#49343E]">
                Share this private link—recipients see only the choreographed experience, never any editing controls.
              </p>
            </div>
            <PillBadge variant="berry">Live</PillBadge>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            <input
              type="text"
              readOnly
              value={shareUrl}
              aria-label="Shareable gift URL"
              className="flex-1 rounded-full border border-[#E6C5D4] bg-white px-4 py-2.5 text-xs sm:text-sm text-[#49343E]"
            />
            <Button variant="primary" size="sm" onClick={copyLink}>
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              {copied ? "Copied!" : "Copy Link"}
            </Button>
            <Button variant="secondary" size="sm" onClick={shareViaWhatsApp}>
              <Share2 className="h-4 w-4" />
              Share / WhatsApp
            </Button>
            <a
              href={`/g/${gift.slug}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#E6CAD6] bg-white px-4 py-2 text-xs font-medium text-[#63364B] hover:bg-[#FCE8EF]/60"
            >
              Open <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          {storageMode !== "supabase" && (
            <p className="text-[11px] text-[#7B616E]">
              Storage notice: Currently running in{" "}
              <strong>
                {storageMode === "ephemeral-tmp"
                  ? "Temporary Preview Storage (Vercel /tmp)"
                  : storageMode === "local-server"
                  ? "Local Server Persistence"
                  : "Local Browser Preview"}
              </strong>{" "}
              mode. Connect Supabase environment variables in Vercel for permanent worldwide shareable links.
            </p>
          )}
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
        <Button variant="outline" size="lg" onClick={onSaveDraft} disabled={saving} className="w-full sm:w-auto">
          <Save className="h-4 w-4" />
          {saving ? "Saving Draft..." : "Save Draft"}
        </Button>

        <Button
          variant="primary"
          size="lg"
          onClick={onPublish}
          disabled={publishing || !gift.recipient.name.trim()}
          className="w-full sm:w-auto"
        >
          <Send className="h-4 w-4" />
          {publishing
            ? "Sealing & Publishing..."
            : gift.status === "published"
            ? "Update Published Gift"
            : "Publish & Generate Share Link"}
        </Button>
      </div>
      {!gift.recipient.name.trim() && (
        <p className="text-right text-xs text-[#A34F72]">
          Please add the recipient&apos;s name in Step 3 before publishing.
        </p>
      )}
    </div>
  );
}
