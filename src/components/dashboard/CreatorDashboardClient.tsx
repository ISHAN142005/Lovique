"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  CalendarClock,
  Check,
  Copy,
  CopyPlus,
  ExternalLink,
  Eye,
  EyeOff,
  Flower2,
  Globe,
  Lock,
  Pencil,
  Plus,
  Search,
  Share2,
  ShieldCheck,
  Sparkles,
  Trash2,
  UserCheck,
} from "lucide-react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Button, EditorialCard, LinkButton, PillBadge } from "@/components/ui/Primitives";
import { THEME_PRESETS } from "@/lib/themes";
import { deleteLocalDraft, listLocalDrafts } from "@/lib/storage/draftStore";
import { cn, formatDisplayDate, formatRelativeTime, getShareUrl } from "@/lib/utils";
import type { GiftSummary } from "@/types/gift";

export function CreatorDashboardClient() {
  const [gifts, setGifts] = useState<GiftSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [storageMode, setStorageMode] = useState<"supabase" | "local-server" | "ephemeral-tmp">("local-server");
  const [filter, setFilter] = useState<"all" | "published" | "draft">("all");
  const [query, setQuery] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3200);
  }, []);

  useEffect(() => {
    let active = true;
    async function hydrate() {
      try {
        const res = await fetch("/api/gifts", { cache: "no-store" });
        if (res.ok) {
          const data = await res.json();
          if (!active) return;
          const serverGifts = (data.gifts ?? []) as GiftSummary[];
          if (data.storageMode) setStorageMode(data.storageMode);

          const serverIds = new Set(serverGifts.map((g) => g.id));
          const localOnly: GiftSummary[] = listLocalDrafts()
            .filter((d) => !serverIds.has(d.id))
            .map((d) => ({
              id: d.id,
              slug: d.slug,
              status: "draft" as const,
              occasion: d.occasion,
              customOccasion: d.customOccasion,
              relationship: d.relationship,
              recipientName: d.recipient.name || "Unsaved Browser Draft",
              senderName: d.recipient.senderName || "You",
              themePreset: d.theme.preset,
              passwordProtected: Boolean(d.privacy.passwordProtected),
              recipientNameLock: Boolean(d.privacy.recipientNameLock),
              expiresAt: d.privacy.expiresAt ?? null,
              photoCount: d.gallery.photos.length,
              boxCount: d.giftBoxes.length,
              createdAt: d.createdAt,
              updatedAt: d.updatedAt,
              publishedAt: null,
            }));

          setGifts([...serverGifts, ...localOnly]);
        }
      } catch {
        if (!active) return;
        const fallback = listLocalDrafts().map((d) => ({
          id: d.id,
          slug: d.slug,
          status: "draft" as const,
          occasion: d.occasion,
          customOccasion: d.customOccasion,
          relationship: d.relationship,
          recipientName: d.recipient.name || "Local Draft",
          senderName: d.recipient.senderName || "You",
          themePreset: d.theme.preset,
          passwordProtected: Boolean(d.privacy.passwordProtected),
          recipientNameLock: Boolean(d.privacy.recipientNameLock),
          expiresAt: d.privacy.expiresAt ?? null,
          photoCount: d.gallery.photos.length,
          boxCount: d.giftBoxes.length,
          createdAt: d.createdAt,
          updatedAt: d.updatedAt,
          publishedAt: null,
        }));
        setGifts(fallback);
      } finally {
        if (active) setLoading(false);
      }
    }
    hydrate();
    return () => {
      active = false;
    };
  }, []);

  const copyGiftLink = async (gift: GiftSummary) => {
    const url = getShareUrl(gift.slug);
    try {
      await navigator.clipboard.writeText(url);
      setCopiedId(gift.id);
      showToast("Shareable link copied to clipboard!");
      setTimeout(() => setCopiedId(null), 2200);
    } catch {
      showToast("Could not copy automatically.");
    }
  };

  const shareWhatsApp = (gift: GiftSummary) => {
    const url = getShareUrl(gift.slug);
    const text = `I made a little LOVIQUE surprise for you, ${gift.recipientName}: ${url}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
  };

  const togglePublish = async (gift: GiftSummary) => {
    const nextStatus = gift.status === "published" ? "draft" : "published";
    const res = await fetch(`/api/gifts/${encodeURIComponent(gift.id)}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: nextStatus }),
    });
    if (res.ok) {
      setGifts((prev) =>
        prev.map((g) => (g.id === gift.id ? { ...g, status: nextStatus } : g))
      );
      showToast(
        nextStatus === "published"
          ? "Gift published — shareable link is now live!"
          : "Gift unpublished and moved back to drafts."
      );
    } else {
      showToast("Open the gift in the studio first to save & publish it.");
    }
  };

  const duplicateGift = async (gift: GiftSummary) => {
    const res = await fetch(`/api/gifts/${encodeURIComponent(gift.id)}/duplicate`, {
      method: "POST",
    });
    if (res.ok) {
      const data = await res.json();
      if (data.gift) {
        setGifts((prev) => [data.gift as GiftSummary, ...prev]);
        showToast("Duplicated into a new draft!");
      }
    } else {
      showToast("Save the gift to the server before duplicating.");
    }
  };

  const deleteGift = async (gift: GiftSummary) => {
    deleteLocalDraft(gift.id);
    await fetch(`/api/gifts/${encodeURIComponent(gift.id)}`, { method: "DELETE" }).catch(() => {});
    setGifts((prev) => prev.filter((g) => g.id !== gift.id));
    setConfirmDeleteId(null);
    showToast("Gift and its private media were permanently removed.");
  };

  const publishedCount = gifts.filter((g) => g.status === "published").length;
  const draftCount = gifts.filter((g) => g.status === "draft").length;

  const visibleGifts = gifts.filter((g) => {
    if (filter !== "all" && g.status !== filter) return false;
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return (
      g.recipientName.toLowerCase().includes(q) ||
      g.occasion.toLowerCase().includes(q) ||
      (g.customOccasion || "").toLowerCase().includes(q)
    );
  });

  return (
    <div className="min-h-screen flex flex-col bg-atelier-paper text-[#49343E]">
      <SiteHeader />

      <main className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
        {/* Dashboard Hero Bar */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <PillBadge variant="blush" className="mb-3">
              <Sparkles className="h-3.5 w-3.5" /> Creator Atelier
            </PillBadge>
            <h1 className="font-editorial text-3xl sm:text-4xl font-medium text-[#49343E]">
              Your Crafted{" "}
              <span className="font-brand italic font-normal text-[#A34F72]">Keepsakes</span>
            </h1>
            <p className="mt-2 text-sm text-[#7B616E] max-w-xl">
              Manage your saved drafts and live shareable surprises. Only you have access to edit,
              unpublish, duplicate, or delete gifts from this dashboard.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E9D6C2] bg-[#FFF1E8] px-3.5 py-1.5 text-xs text-[#7D5844]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#A34F72]" />
              {storageMode === "supabase"
                ? "Supabase Cloud Storage"
                : storageMode === "ephemeral-tmp"
                ? "Temporary Preview Storage (Add Supabase for Permanent Links)"
                : "Local Server Persistence"}
            </span>
            <LinkButton href="/create" variant="primary" size="md">
              <Plus className="h-4 w-4" />
              Create New Gift
            </LinkButton>
          </div>
        </div>

        {/* Summary Metrics Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <EditorialCard className="p-5 flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-[#7B616E]">Total Gifts</p>
              <p className="mt-1 font-brand text-3xl font-semibold text-[#63364B]">{gifts.length}</p>
            </div>
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FCE8EF] text-[#A34F72]">
              <Flower2 className="h-5 w-5" />
            </span>
          </EditorialCard>

          <EditorialCard className="p-5 flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-[#7B616E]">Published Links</p>
              <p className="mt-1 font-brand text-3xl font-semibold text-[#63364B]">{publishedCount}</p>
            </div>
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EDF5EE] text-[#4E7B53]">
              <Globe className="h-5 w-5" />
            </span>
          </EditorialCard>

          <EditorialCard className="p-5 flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-[#7B616E]">Saved Drafts</p>
              <p className="mt-1 font-brand text-3xl font-semibold text-[#63364B]">{draftCount}</p>
            </div>
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FFF1E8] text-[#9E6B4B]">
              <Pencil className="h-5 w-5" />
            </span>
          </EditorialCard>
        </div>

        {/* Filter & Search Bar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div className="flex items-center gap-1.5">
            {(
              [
                { id: "all", label: `All (${gifts.length})` },
                { id: "published", label: `Published (${publishedCount})` },
                { id: "draft", label: `Drafts (${draftCount})` },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={cn(
                  "rounded-full border px-4 py-1.5 text-xs font-medium transition-all cursor-pointer",
                  filter === tab.id
                    ? "bg-[#63364B] text-[#FFF9F4] border-[#63364B]"
                    : "bg-white text-[#63364B] border-[#EED2DE] hover:bg-[#FCE8EF]/60"
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#A38A96]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by recipient or occasion..."
              aria-label="Search gifts"
              className="w-full rounded-full border border-[#EED2DE] bg-white pl-10 pr-4 py-2 text-xs sm:text-sm text-[#49343E] focus:border-[#A34F72] focus:outline-none"
            />
          </div>
        </div>

        {toast && (
          <div
            role="status"
            className="rounded-2xl border border-[#DFB4C7] bg-[#FCE8EF] px-4 py-3 text-sm text-[#63364B]"
          >
            {toast}
          </div>
        )}

        {/* Cards Grid / Loading / Empty States */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-64 rounded-[28px] border border-[#F0D7E1] bg-white/70 animate-pulse"
              />
            ))}
          </div>
        ) : visibleGifts.length === 0 ? (
          <EditorialCard className="p-12 text-center space-y-5">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#FCE8EF] text-[#A34F72]">
              <Flower2 className="h-7 w-7" />
            </div>
            <div className="space-y-1.5">
              <h2 className="font-editorial text-2xl text-[#49343E]">
                {gifts.length === 0 ? "Your atelier is ready for its first gift" : "No matching gifts"}
              </h2>
              <p className="text-sm text-[#7B616E] max-w-md mx-auto">
                {gifts.length === 0
                  ? "Arrange a custom bouquet, write a wax-sealed letter, upload favorite memories, and share one unforgettable link."
                  : "Try clearing your search filter or switching tabs above."}
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              <LinkButton href="/create" variant="primary" size="md">
                <Plus className="h-4 w-4" /> Create Something Magical
              </LinkButton>
              <LinkButton href="/demo" variant="outline" size="md">
                Explore Live Demo
              </LinkButton>
            </div>
          </EditorialCard>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleGifts.map((gift) => {
              const themeDef = THEME_PRESETS[gift.themePreset] ?? THEME_PRESETS["dreamy-pink"];
              const isPublished = gift.status === "published";
              const isConfirmingDelete = confirmDeleteId === gift.id;

              return (
                <EditorialCard key={gift.id} className="overflow-hidden flex flex-col justify-between">
                  <div>
                    {/* Theme Accent Top Ribbon */}
                    <div
                      className="h-14 w-full px-5 flex items-center justify-between"
                      style={{ background: themeDef.swatchGradient }}
                    >
                      <span
                        className={cn(
                          "rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.16em]",
                          isPublished
                            ? "bg-[#63364B] text-[#FFF9F4]"
                            : "bg-white/90 text-[#63364B]"
                        )}
                      >
                        {isPublished ? "Published" : "Draft"}
                      </span>
                      <span className="rounded-full bg-white/85 px-2.5 py-0.5 text-[10px] font-medium text-[#63364B]">
                        {themeDef.name}
                      </span>
                    </div>

                    <div className="p-5 space-y-3">
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.16em] text-[#A34F72]">
                          {gift.occasion === "custom"
                            ? gift.customOccasion || "Custom Occasion"
                            : gift.occasion.replace("-", " ")}
                        </p>
                        <h3 className="mt-0.5 font-editorial text-2xl font-medium text-[#49343E] truncate">
                          For {gift.recipientName}
                        </h3>
                        <p className="text-xs text-[#7B616E]">
                          From {gift.senderName} · Updated {formatRelativeTime(gift.updatedAt)}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-1.5 text-[11px] text-[#63364B]">
                        <span className="rounded-full bg-[#FFF9F4] border border-[#F0D7E1] px-2.5 py-0.5">
                          {gift.photoCount} photo{gift.photoCount === 1 ? "" : "s"}
                        </span>
                        <span className="rounded-full bg-[#FFF9F4] border border-[#F0D7E1] px-2.5 py-0.5">
                          {gift.boxCount} box{gift.boxCount === 1 ? "" : "es"}
                        </span>
                        {gift.passwordProtected && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#FCE8EF] px-2.5 py-0.5 text-[#A34F72]">
                            <Lock className="h-2.5 w-2.5" /> Password
                          </span>
                        )}
                        {gift.recipientNameLock && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#EFE7FA] px-2.5 py-0.5 text-[#6B4A82]">
                            <UserCheck className="h-2.5 w-2.5" /> Name Lock
                          </span>
                        )}
                        {gift.expiresAt && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF1E8] px-2.5 py-0.5 text-[#8C624C]">
                            <CalendarClock className="h-2.5 w-2.5" /> Exp {formatDisplayDate(gift.expiresAt)}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Card Actions */}
                  <div className="border-t border-[#F0D7E1] bg-[#FFFDFB] p-4 space-y-2.5">
                    {isPublished && (
                      <div className="flex items-center gap-1.5">
                        <Button
                          variant="primary"
                          size="sm"
                          onClick={() => copyGiftLink(gift)}
                          className="flex-1"
                        >
                          {copiedId === gift.id ? (
                            <Check className="h-3.5 w-3.5" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" />
                          )}
                          {copiedId === gift.id ? "Copied" : "Copy Link"}
                        </Button>
                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={() => shareWhatsApp(gift)}
                          aria-label="Share via WhatsApp"
                        >
                          <Share2 className="h-3.5 w-3.5" />
                        </Button>
                        <a
                          href={`/g/${gift.slug}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="Open live recipient gift"
                          className="inline-flex items-center justify-center rounded-full border border-[#E6CAD6] bg-white p-2 text-[#63364B] hover:bg-[#FCE8EF]/60"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <Link
                        href={`/create/${gift.id}`}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#EED2DE] bg-white px-3 py-1.5 text-xs font-medium text-[#63364B] hover:bg-[#FCE8EF]"
                      >
                        <Pencil className="h-3 w-3" /> Edit
                      </Link>

                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => togglePublish(gift)}
                          title={isPublished ? "Unpublish gift" : "Publish gift"}
                          className="inline-flex items-center gap-1 rounded-full border border-[#EED2DE] bg-white px-2.5 py-1.5 text-xs text-[#63364B] hover:bg-[#FCE8EF] cursor-pointer"
                        >
                          {isPublished ? (
                            <>
                              <EyeOff className="h-3 w-3" /> Unpublish
                            </>
                          ) : (
                            <>
                              <Eye className="h-3 w-3" /> Publish
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => duplicateGift(gift)}
                          title="Duplicate gift"
                          aria-label="Duplicate gift"
                          className="rounded-full border border-[#EED2DE] bg-white p-1.5 text-[#63364B] hover:bg-[#FCE8EF] cursor-pointer"
                        >
                          <CopyPlus className="h-3.5 w-3.5" />
                        </button>

                        {!isConfirmingDelete ? (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(gift.id)}
                            title="Delete gift"
                            aria-label="Delete gift"
                            className="rounded-full border border-[#F0D7E1] bg-white p-1.5 text-[#A34F72] hover:bg-[#FCE8EF] cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => deleteGift(gift)}
                            className="rounded-full bg-[#A34F72] px-2.5 py-1 text-[11px] font-medium text-white hover:bg-[#8A3B5C] cursor-pointer"
                          >
                            Confirm Delete
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </EditorialCard>
              );
            })}
          </div>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}
