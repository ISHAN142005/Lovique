"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CalendarHeart,
  Camera,
  Check,
  CloudCheck,
  Eye,
  Flower2,
  Gift,
  LayoutList,
  MailOpen,
  Music,
  Save,
  Sparkles,
  Wand2,
} from "lucide-react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Button } from "@/components/ui/Primitives";
import {
  StepOccasion,
  StepRecipientDetails,
  StepRelationship,
} from "@/components/studio/StudioStepBasics";
import { StudioStepTheme } from "@/components/studio/StudioStepTheme";
import { StudioStepSequence } from "@/components/studio/StudioStepSequence";
import { StudioStepReview } from "@/components/studio/StudioStepReview";
import { StudioPreviewModal } from "@/components/studio/StudioPreviewModal";
import { createDefaultGift } from "@/lib/giftDefaults";
import { loadLocalDraft, saveLocalDraft } from "@/lib/storage/draftStore";
import { cn } from "@/lib/utils";
import type { GiftProject } from "@/types/gift";

export type StudioModuleTab =
  | "bouquet"
  | "photos"
  | "letter"
  | "gift-boxes"
  | "timeline"
  | "audio"
  | "surprises"
  | "sequence";

const WIZARD_STEPS = [
  { id: 1, label: "Occasion" },
  { id: 2, label: "Relationship" },
  { id: 3, label: "Details" },
  { id: 4, label: "Theme" },
  { id: 5, label: "Craft Modules" },
  { id: 6, label: "Review & Publish" },
] as const;

const MODULE_TABS: { id: StudioModuleTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "bouquet", label: "Bouquet", icon: Flower2 },
  { id: "photos", label: "Photos", icon: Camera },
  { id: "letter", label: "Love Letter", icon: MailOpen },
  { id: "gift-boxes", label: "Gift Boxes", icon: Gift },
  { id: "timeline", label: "Timeline", icon: CalendarHeart },
  { id: "audio", label: "Music & Voice", icon: Music },
  { id: "surprises", label: "Surprises & Delights", icon: Sparkles },
  { id: "sequence", label: "Order", icon: LayoutList },
];

export interface GiftStudioModulesRenderers {
  bouquet?: (props: { gift: GiftProject; onChange: (u: (prev: GiftProject) => GiftProject) => void }) => React.ReactNode;
  photos?: (props: { gift: GiftProject; onChange: (u: (prev: GiftProject) => GiftProject) => void }) => React.ReactNode;
  letter?: (props: { gift: GiftProject; onChange: (u: (prev: GiftProject) => GiftProject) => void }) => React.ReactNode;
  giftBoxes?: (props: { gift: GiftProject; onChange: (u: (prev: GiftProject) => GiftProject) => void }) => React.ReactNode;
  timeline?: (props: { gift: GiftProject; onChange: (u: (prev: GiftProject) => GiftProject) => void }) => React.ReactNode;
  audio?: (props: { gift: GiftProject; onChange: (u: (prev: GiftProject) => GiftProject) => void }) => React.ReactNode;
  surprises?: (props: { gift: GiftProject; onChange: (u: (prev: GiftProject) => GiftProject) => void }) => React.ReactNode;
  previewExperience?: (gift: GiftProject) => React.ReactNode;
}

interface GiftStudioShellProps {
  initialGiftId?: string;
  initialPreset?: string;
  renderers?: GiftStudioModulesRenderers;
}

export function GiftStudioShell({
  initialGiftId,
  initialPreset,
  renderers,
}: GiftStudioShellProps) {
  const [gift, setGift] = useState<GiftProject>(() => createDefaultGift(initialPreset));
  const [step, setStep] = useState<number>(1);
  const [activeModule, setActiveModule] = useState<StudioModuleTab>("bouquet");
  const [previewOpen, setPreviewOpen] = useState(false);
  const [autosaveStatus, setAutosaveStatus] = useState<"idle" | "saving" | "saved">("idle");
  const [savingServer, setSavingServer] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [storageMode, setStorageMode] = useState<
    "supabase" | "local-server" | "ephemeral-tmp" | "browser-only"
  >("local-server");
  const hydratedRef = useRef(false);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  }, []);

  // Load existing gift from server API (or local draft fallback) when editing an existing ID
  useEffect(() => {
    let active = true;
    async function hydrate() {
      if (initialGiftId) {
        try {
          const res = await fetch(`/api/gifts/${encodeURIComponent(initialGiftId)}`);
          if (res.ok) {
            const data = await res.json();
            if (active && data.gift) {
              setGift(data.gift as GiftProject);
              if (data.storageMode) setStorageMode(data.storageMode);
              hydratedRef.current = true;
              return;
            }
          }
        } catch {
          // Fall back to local browser draft if API unavailable
        }
        const local = loadLocalDraft(initialGiftId);
        if (active && local) {
          setGift(local);
        }
      }
      hydratedRef.current = true;
    }
    hydrate();
    return () => {
      active = false;
    };
  }, [initialGiftId]);

  // Debounced local autosave
  useEffect(() => {
    if (!hydratedRef.current) return;
    setAutosaveStatus("saving");
    const timer = setTimeout(() => {
      saveLocalDraft(gift);
      setAutosaveStatus("saved");
    }, 450);
    return () => clearTimeout(timer);
  }, [gift]);

  const updateGift = useCallback((updater: (prev: GiftProject) => GiftProject) => {
    setGift((prev) => ({
      ...updater(prev),
      updatedAt: new Date().toISOString(),
    }));
  }, []);

  const persistGift = async (targetStatus: "draft" | "published") => {
    const isPublish = targetStatus === "published";
    if (isPublish) setPublishing(true);
    else setSavingServer(true);

    try {
      const payload: GiftProject = {
        ...gift,
        status: targetStatus,
        publishedAt: isPublish ? gift.publishedAt ?? new Date().toISOString() : gift.publishedAt,
        updatedAt: new Date().toISOString(),
      };
      saveLocalDraft(payload);

      const res = await fetch("/api/gifts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        const data = await res.json();
        if (data.storageMode) setStorageMode(data.storageMode);
        if (data.gift) {
          setGift(data.gift as GiftProject);
          saveLocalDraft(data.gift as GiftProject);
        }
        showToast(isPublish ? "Gift published! Your shareable link is ready." : "Draft saved safely.");
      } else {
        const errBody = await res.json().catch(() => ({}));
        const reason = typeof errBody?.error === "string" ? errBody.error : `Server returned ${res.status}`;
        setStorageMode("browser-only");
        showToast(`Could not publish to cloud storage (${reason}). Saved locally in browser.`);
      }
    } catch {
      setStorageMode("browser-only");
      showToast("Draft saved locally in your browser.");
    } finally {
      setSavingServer(false);
      setPublishing(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-atelier-paper text-[#49343E]">
      <SiteHeader compact />

      {/* Studio Top Bar */}
      <div className="border-b border-[#F0D7E1] bg-white/85 backdrop-blur-md sticky top-16 z-30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <Link
                href="/dashboard"
                className="text-xs font-medium text-[#7B616E] hover:text-[#63364B] transition-colors"
              >
                &larr; Dashboard
              </Link>
              <span className="text-[#E9D6C2]">|</span>
              <span className="font-editorial text-base sm:text-lg font-medium text-[#49343E]">
                {gift.recipient.name ? `Gift for ${gift.recipient.name}` : "New LOVIQUE Gift"}
              </span>
              <span className="hidden sm:inline-flex items-center gap-1 rounded-full bg-[#FFF1E8] px-2.5 py-0.5 text-[11px] text-[#8C624C]">
                <CloudCheck className="h-3 w-3" />
                {autosaveStatus === "saving" ? "Autosaving..." : "Draft synced"}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <Button variant="secondary" size="sm" onClick={() => setPreviewOpen(true)}>
                <Eye className="h-3.5 w-3.5" />
                Preview
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => persistGift("draft")}
                disabled={savingServer}
              >
                <Save className="h-3.5 w-3.5" />
                {savingServer ? "Saving..." : "Save Draft"}
              </Button>
            </div>
          </div>

          {/* 6-Step Progress Indicator */}
          <nav aria-label="Gift creation steps" className="mt-3 flex items-center gap-1.5 overflow-x-auto pb-1">
            {WIZARD_STEPS.map((s) => {
              const isCurrent = step === s.id;
              const isDone = step > s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setStep(s.id)}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-all cursor-pointer",
                    isCurrent
                      ? "bg-[#63364B] text-[#FFF9F4] border-[#63364B]"
                      : isDone
                      ? "bg-[#FCE8EF] text-[#63364B] border-[#F0D1DE]"
                      : "bg-white text-[#7B616E] border-[#F0D7E1] hover:bg-[#FFF9F4]"
                  )}
                >
                  <span
                    className={cn(
                      "flex h-4 w-4 items-center justify-center rounded-full text-[10px]",
                      isCurrent
                        ? "bg-[#FFF9F4] text-[#63364B]"
                        : isDone
                        ? "bg-[#A34F72] text-[#FFF9F4]"
                        : "bg-[#FCE8EF] text-[#A34F72]"
                    )}
                  >
                    {isDone ? <Check className="h-2.5 w-2.5" /> : s.id}
                  </span>
                  {s.label}
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Main Step Workspace */}
      <main className="flex-1 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        {toast && (
          <div
            role="status"
            className="mb-6 rounded-2xl border border-[#DFB4C7] bg-[#FCE8EF] px-4 py-3 text-sm text-[#63364B] flex items-center justify-between shadow-xs"
          >
            <span>{toast}</span>
          </div>
        )}

        <div className="rounded-[32px] border border-[#F0D7E1] bg-white/95 p-5 sm:p-8 lg:p-10 shadow-lovique">
          {step === 1 && <StepOccasion gift={gift} onChange={updateGift} />}
          {step === 2 && <StepRelationship gift={gift} onChange={updateGift} />}
          {step === 3 && <StepRecipientDetails gift={gift} onChange={updateGift} />}
          {step === 4 && <StudioStepTheme gift={gift} onChange={updateGift} />}

          {step === 5 && (
            <div className="space-y-6">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#A34F72]">
                  Step 5 of 6 · Modular Atelier
                </p>
                <h2 className="mt-1 font-editorial text-2xl sm:text-3xl font-medium text-[#49343E]">
                  Craft each chapter of your surprise
                </h2>
                <p className="mt-2 text-sm text-[#7B616E]">
                  Switch between studios below—toggle any section on or off and personalize only what feels right.
                </p>
              </div>

              {/* Module Navigation Bar */}
              <div className="flex flex-wrap gap-2 border-b border-[#F0D7E1] pb-4">
                {MODULE_TABS.map((tab) => {
                  const Icon = tab.icon;
                  const active = activeModule === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveModule(tab.id)}
                      className={cn(
                        "inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs sm:text-sm font-medium transition-all cursor-pointer",
                        active
                          ? "bg-[#63364B] text-[#FFF9F4] border-[#63364B] shadow-xs"
                          : "bg-[#FFF9F4] text-[#63364B] border-[#EED2DE] hover:bg-[#FCE8EF]/70"
                      )}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* Active Module Panel */}
              <div className="pt-1">
                {activeModule === "bouquet" &&
                  (renderers?.bouquet ? (
                    renderers.bouquet({ gift, onChange: updateGift })
                  ) : (
                    <ModulePlaceholder title="Virtual Bouquet Studio" />
                  ))}
                {activeModule === "photos" &&
                  (renderers?.photos ? (
                    renderers.photos({ gift, onChange: updateGift })
                  ) : (
                    <ModulePlaceholder title="Personal Photo Gallery" />
                  ))}
                {activeModule === "letter" &&
                  (renderers?.letter ? (
                    renderers.letter({ gift, onChange: updateGift })
                  ) : (
                    <ModulePlaceholder title="Love Letter & Wax Seal Studio" />
                  ))}
                {activeModule === "gift-boxes" &&
                  (renderers?.giftBoxes ? (
                    renderers.giftBoxes({ gift, onChange: updateGift })
                  ) : (
                    <ModulePlaceholder title="Interactive Gift Boxes" />
                  ))}
                {activeModule === "timeline" &&
                  (renderers?.timeline ? (
                    renderers.timeline({ gift, onChange: updateGift })
                  ) : (
                    <ModulePlaceholder title="Memory Timeline" />
                  ))}
                {activeModule === "audio" &&
                  (renderers?.audio ? (
                    renderers.audio({ gift, onChange: updateGift })
                  ) : (
                    <ModulePlaceholder title="Music & Voice Studio" />
                  ))}
                {activeModule === "surprises" &&
                  (renderers?.surprises ? (
                    renderers.surprises({ gift, onChange: updateGift })
                  ) : (
                    <ModulePlaceholder title="Interactive Surprises & Delights" />
                  ))}
                {activeModule === "sequence" && (
                  <StudioStepSequence gift={gift} onChange={updateGift} />
                )}
              </div>
            </div>
          )}

          {step === 6 && (
            <StudioStepReview
              gift={gift}
              onChange={updateGift}
              onSaveDraft={() => persistGift("draft")}
              onPublish={() => persistGift("published")}
              onOpenPreview={() => setPreviewOpen(true)}
              saving={savingServer}
              publishing={publishing}
              storageMode={storageMode}
            />
          )}

          {/* Bottom Back / Next Navigation */}
          <div className="mt-10 flex items-center justify-between border-t border-[#F0D7E1] pt-6">
            <Button
              variant="outline"
              size="md"
              disabled={step === 1}
              onClick={() => setStep((s) => Math.max(1, s - 1))}
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>

            <span className="text-xs text-[#7B616E]">
              Step {step} of {WIZARD_STEPS.length}
            </span>

            {step < WIZARD_STEPS.length ? (
              <Button
                variant="primary"
                size="md"
                onClick={() => setStep((s) => Math.min(WIZARD_STEPS.length, s + 1))}
              >
                Next: {WIZARD_STEPS[step].label}
                <ArrowRight className="h-4 w-4" />
              </Button>
            ) : (
              <Button variant="secondary" size="md" onClick={() => setPreviewOpen(true)}>
                <Wand2 className="h-4 w-4" />
                Live Preview
              </Button>
            )}
          </div>
        </div>
      </main>

      <StudioPreviewModal
        gift={gift}
        open={previewOpen}
        onClose={() => setPreviewOpen(false)}
        renderExperience={renderers?.previewExperience}
      />
    </div>
  );
}

function ModulePlaceholder({ title }: { title: string }) {
  return (
    <div className="rounded-3xl border border-dashed border-[#E5C5D4] bg-[#FFF9F4] p-10 text-center">
      <p className="font-editorial text-xl text-[#49343E]">{title}</p>
      <p className="mt-2 text-sm text-[#7B616E]">
        Ready to attach the bespoke interactive editor component.
      </p>
    </div>
  );
}
