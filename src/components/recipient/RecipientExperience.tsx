"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  FastForward,
  Flower2,
  Gift,
  Heart,
  MailOpen,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { LoviqueMonogramSvg } from "@/components/brand/LoviqueLogo";
import { FloatingPetals, PearlDivider, SatinBow, WaxSeal } from "@/components/decorations/FloralElements";
import { BouquetCanvas } from "@/components/bouquet/BouquetCanvas";
import { PhotoGalleryView } from "@/components/gallery/PhotoGalleryView";
import { InteractiveEnvelopeLetter } from "@/components/letter/InteractiveEnvelopeLetter";
import { GiftBoxesExperience } from "@/components/boxes/GiftBoxesExperience";
import { MemoryTimelineView } from "@/components/timeline/MemoryTimelineView";
import { GiftAudioPlayer } from "@/components/audio/GiftAudioPlayer";
import { SurprisesExperience } from "@/components/surprises/SurprisesExperience";
import { DelightsExperience } from "@/components/delights/DelightsExperience";
import { resolveTheme } from "@/lib/themes";
import { formatDisplayDate } from "@/lib/utils";
import type { ExperienceSectionId, PublicGiftPayload } from "@/types/gift";

type Stage = "loading" | "welcome" | "opened";

interface RecipientExperienceProps {
  gift: PublicGiftPayload;
  isPreview?: boolean;
}

export function RecipientExperience({ gift, isPreview = false }: RecipientExperienceProps) {
  const reducedMotionPref = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const [stage, setStage] = useState<Stage>("loading");
  const [replaySeed, setReplaySeed] = useState(0);

  const prefersReducedMotion = mounted && Boolean(reducedMotionPref);

  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const theme = resolveTheme(gift.theme);
  const colors = theme.resolvedColors;

  useEffect(() => {
    if (stage !== "loading") return;
    const timer = setTimeout(() => {
      setStage("welcome");
    }, prefersReducedMotion ? 50 : 950);
    return () => clearTimeout(timer);
  }, [stage, prefersReducedMotion]);

  const recipientDisplay = gift.recipient.nickname || gift.recipient.name || "Someone Special";
  const senderDisplay = gift.recipient.senderName || "Someone who cares deeply";
  const occasionLabel =
    gift.occasion === "custom"
      ? gift.customOccasion || "A Special Moment"
      : gift.occasion.replace("-", " ");

  const hasSurprises = Object.values(gift.surprises).some((s) => s.enabled);
  const hasDelights = gift.delights.enabled.length > 0;

  const activeSections = gift.sectionOrder.filter((sec) => {
    if (sec === "bouquet") return gift.bouquet.enabled;
    if (sec === "photos") return gift.gallery.enabled && gift.gallery.photos.length > 0;
    if (sec === "letter") return gift.letter.enabled;
    if (sec === "gift-boxes") return gift.giftBoxes.length > 0;
    if (sec === "timeline") return gift.timeline.length > 0;
    if (sec === "surprises") return hasSurprises;
    if (sec === "delights") return hasDelights;
    return false;
  });

  const handleReplay = () => {
    setReplaySeed((s) => s + 1);
    setStage(prefersReducedMotion ? "welcome" : "loading");
    if (typeof window !== "undefined" && !isPreview) {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
    }
  };

  const renderSection = (sec: ExperienceSectionId) => {
    switch (sec) {
      case "bouquet":
        return (
          <motion.section
            key="bouquet"
            id="chapter-bouquet"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.65 }}
            className="space-y-6 text-center"
          >
            <div>
              <p
                className="text-[11px] font-semibold uppercase tracking-[0.22em]"
                style={{ color: colors.accentDeep }}
              >
                Hand-Arranged For You
              </p>
              <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-medium">
                Your Bespoke Bouquet
              </h2>
            </div>
            <div className="mx-auto max-w-md">
              <BouquetCanvas
                bouquet={gift.bouquet}
                animateReveal={!prefersReducedMotion}
                revealKey={replaySeed}
              />
            </div>
          </motion.section>
        );

      case "photos":
        return (
          <motion.section
            key="photos"
            id="chapter-photos"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.65 }}
            className="space-y-8"
          >
            <div className="text-center max-w-xl mx-auto">
              <p
                className="text-[11px] font-semibold uppercase tracking-[0.22em]"
                style={{ color: colors.accentDeep }}
              >
                Captured Keepsakes
              </p>
              <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-medium">
                {gift.gallery.title || "Moments I Keep Close"}
              </h2>
              {gift.gallery.subtitle && (
                <p className="mt-2 text-sm" style={{ color: colors.mutedText }}>
                  {gift.gallery.subtitle}
                </p>
              )}
            </div>
            <PhotoGalleryView gallery={gift.gallery} accentColor={colors.accentDeep} />
          </motion.section>
        );

      case "letter":
        return (
          <motion.section
            key="letter"
            id="chapter-letter"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65 }}
            className="space-y-7"
          >
            <div className="text-center max-w-xl mx-auto">
              <p
                className="text-[11px] font-semibold uppercase tracking-[0.22em]"
                style={{ color: colors.accentDeep }}
              >
                Sealed With Care
              </p>
              <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-medium">
                A Letter Written Just For You
              </h2>
            </div>
            <InteractiveEnvelopeLetter
              letter={gift.letter}
              recipientName={gift.recipient.name}
              senderName={gift.recipient.senderName}
            />
          </motion.section>
        );

      case "gift-boxes":
        return (
          <motion.section
            key="gift-boxes"
            id="chapter-boxes"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65 }}
            className="space-y-8"
          >
            <div className="text-center max-w-xl mx-auto">
              <p
                className="text-[11px] font-semibold uppercase tracking-[0.22em]"
                style={{ color: colors.accentDeep }}
              >
                Wrapped Surprises
              </p>
              <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-medium">
                Untie Every Ribbon
              </h2>
              <p className="mt-2 text-sm" style={{ color: colors.mutedText }}>
                Tap each gift box below to reveal what&apos;s tucked inside.
              </p>
            </div>
            <GiftBoxesExperience boxes={gift.giftBoxes} />
          </motion.section>
        );

      case "timeline":
        return (
          <motion.section
            key="timeline"
            id="chapter-timeline"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.65 }}
            className="space-y-8"
          >
            <div className="text-center max-w-xl mx-auto">
              <p
                className="text-[11px] font-semibold uppercase tracking-[0.22em]"
                style={{ color: colors.accentDeep }}
              >
                Our Story So Far
              </p>
              <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-medium">
                Memory Timeline
              </h2>
            </div>
            <MemoryTimelineView items={gift.timeline} />
          </motion.section>
        );

      case "surprises":
        return (
          <motion.section
            key="surprises"
            id="chapter-surprises"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.65 }}
            className="space-y-8"
          >
            <div className="text-center max-w-xl mx-auto">
              <p
                className="text-[11px] font-semibold uppercase tracking-[0.22em]"
                style={{ color: colors.accentDeep }}
              >
                Little Wonders
              </p>
              <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-medium">
                Interactive Surprises To Explore
              </h2>
            </div>
            <SurprisesExperience surprises={gift.surprises} />
          </motion.section>
        );

      case "delights":
        return (
          <motion.section
            key="delights"
            id="chapter-delights"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.65 }}
            className="space-y-8"
          >
            <div className="text-center max-w-xl mx-auto">
              <p
                className="text-[11px] font-semibold uppercase tracking-[0.22em]"
                style={{ color: colors.accentDeep }}
              >
                Sweet Finishing Touches
              </p>
              <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-medium">
                A Few Extra Delights
              </h2>
            </div>
            <DelightsExperience delights={gift.delights} />
          </motion.section>
        );
    }
  };

  return (
    <div
      className="relative min-h-screen w-full overflow-x-hidden transition-colors duration-500"
      style={{
        backgroundColor: colors.background,
        color: colors.text,
      }}
    >
      {/* Gentle drifting petals / decorations unless minimal or reduced motion */}
      {mounted && !prefersReducedMotion && gift.theme.decorations !== "minimal" && (
        <FloatingPetals density={stage === "opened" ? "soft" : "celebration"} />
      )}

      <AnimatePresence mode="wait">
        {/* SCENE 1: Soft Loading Transition */}
        {stage === "loading" && (
          <motion.div
            key="scene-loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45 }}
            className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center"
          >
            <motion.div
              animate={{ scale: [0.95, 1.05, 0.95] }}
              transition={{ duration: 1.8, repeat: Infinity }}
            >
              <LoviqueMonogramSvg tone="rosewood" size={68} />
            </motion.div>
            <p
              className="mt-5 font-brand italic text-2xl"
              style={{ color: colors.accentDeep }}
            >
              Preparing something made just for you...
            </p>
            <button
              type="button"
              onClick={() => setStage("opened")}
              className="mt-8 inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs opacity-75 hover:opacity-100 cursor-pointer"
              style={{ borderColor: colors.border }}
            >
              <FastForward className="h-3.5 w-3.5" /> Skip Intro
            </button>
          </motion.div>
        )}

        {/* SCENES 2, 3, 4: Personalized Welcome + Clickable Centerpiece */}
        {stage === "welcome" && (
          <motion.div
            key="scene-welcome"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.6 }}
            className="relative z-10 flex min-h-screen flex-col items-center justify-center px-5 py-12 text-center"
          >
            <div className="mx-auto max-w-lg space-y-6">
              <div className="flex justify-center">
                <LoviqueMonogramSvg tone="dark" size={44} />
              </div>

              <div className="space-y-3">
                <p
                  className="text-xs font-semibold uppercase tracking-[0.24em]"
                  style={{ color: colors.accentDeep }}
                >
                  {occasionLabel}
                  {gift.recipient.occasionDate
                    ? ` · ${formatDisplayDate(gift.recipient.occasionDate)}`
                    : ""}
                </p>
                <h1 className="font-editorial text-4xl sm:text-5xl font-medium leading-tight">
                  Hey,{" "}
                  <span className="font-brand italic font-normal" style={{ color: colors.accentDeep }}>
                    {recipientDisplay}
                  </span>
                  ...
                </h1>
                <p className="text-base sm:text-lg" style={{ color: colors.mutedText }}>
                  {senderDisplay} has made a little something for you.
                </p>
              </div>

              {/* Interactive Opening Centerpiece */}
              <motion.button
                type="button"
                onClick={() => setStage("opened")}
                whileHover={prefersReducedMotion ? undefined : { y: -5, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="group relative mx-auto mt-6 block w-full max-w-sm rounded-[32px] border p-8 sm:p-10 shadow-lovique-lg cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A34F72]"
                style={{
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                }}
              >
                <div className="flex flex-col items-center">
                  {gift.openingStyle === "envelope" && (
                    <WaxSeal color={colors.accentDeep} monogram="LQ" size={72} />
                  )}
                  {gift.openingStyle === "gift-box" && (
                    <div
                      className="flex h-24 w-24 items-center justify-center rounded-3xl border shadow-lovique"
                      style={{ backgroundColor: colors.accent, borderColor: colors.border }}
                    >
                      <SatinBow color={colors.accentDeep} accent="#FFF9F4" size={62} />
                    </div>
                  )}
                  {gift.openingStyle === "bouquet" && (
                    <div
                      className="flex h-24 w-24 items-center justify-center rounded-full border shadow-lovique"
                      style={{ backgroundColor: colors.accent, borderColor: colors.border }}
                    >
                      <Flower2 className="h-11 w-11" style={{ color: colors.accentDeep }} />
                    </div>
                  )}

                  <p className="mt-5 font-editorial text-xl font-medium">
                    Tap to open your surprise
                  </p>
                  <span
                    className="mt-4 inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-medium text-[#FFF9F4] shadow-lovique transition-transform group-hover:scale-105"
                    style={{ backgroundColor: colors.accentDeep }}
                  >
                    {gift.openingStyle === "envelope" && <MailOpen className="h-4 w-4" />}
                    {gift.openingStyle === "gift-box" && <Gift className="h-4 w-4" />}
                    {gift.openingStyle === "bouquet" && <Sparkles className="h-4 w-4" />}
                    Open My Gift
                  </span>
                </div>
              </motion.button>

              <button
                type="button"
                onClick={() => setStage("opened")}
                className="inline-flex items-center gap-1 text-xs opacity-65 hover:opacity-100 cursor-pointer"
              >
                <FastForward className="h-3 w-3" /> Skip animation & view everything
              </button>
            </div>
          </motion.div>
        )}

        {/* SCENES 5-8 + FINAL SCENE: Full Unfolded Storybook */}
        {stage === "opened" && (
          <motion.div
            key="scene-opened"
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7 }}
            className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 pt-10 pb-24 space-y-20 sm:space-y-24"
          >
            {/* Opening Greeting Header + User-Controlled Music Bar */}
            <header className="text-center space-y-6 pt-4">
              <div className="flex justify-center">
                <span
                  className="inline-flex items-center gap-2 rounded-full border px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.2em]"
                  style={{
                    backgroundColor: colors.surface,
                    borderColor: colors.border,
                    color: colors.accentDeep,
                  }}
                >
                  <Heart className="h-3 w-3 fill-current" />
                  Made Especially For {gift.recipient.name || recipientDisplay}
                </span>
              </div>

              <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.1] max-w-3xl mx-auto">
                {gift.recipient.nickname ? (
                  <>
                    For You,{" "}
                    <span className="font-brand italic font-normal" style={{ color: colors.accentDeep }}>
                      {gift.recipient.nickname}
                    </span>
                  </>
                ) : (
                  <>
                    A Little World For{" "}
                    <span className="font-brand italic font-normal" style={{ color: colors.accentDeep }}>
                      {gift.recipient.name || "You"}
                    </span>
                  </>
                )}
              </h1>

              {gift.recipient.greeting && (
                <p
                  className="mx-auto max-w-2xl font-brand italic text-xl sm:text-2xl leading-relaxed"
                  style={{ color: colors.mutedText }}
                >
                  &ldquo;{gift.recipient.greeting}&rdquo;
                </p>
              )}

              {/* User-Controlled Music & Voice Note Controls */}
              <div className="pt-2 flex justify-center">
                <GiftAudioPlayer audio={gift.audio} />
              </div>

              <PearlDivider />
            </header>

            {/* Choreographed Story Chapters in Creator's Exact Sequence */}
            <div className="space-y-20 sm:space-y-24">
              {activeSections.map((sec) => renderSection(sec))}
            </div>

            {/* FINAL SCENE: Closing Keepsake Message & Replay */}
            <motion.footer
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65 }}
              className="mx-auto max-w-2xl rounded-[34px] border p-8 sm:p-12 text-center shadow-lovique-lg space-y-6"
              style={{
                backgroundColor: colors.surface,
                borderColor: colors.border,
              }}
            >
              <div className="flex justify-center">
                <SatinBow color={colors.accentDeep} accent={colors.accent} size={56} />
              </div>

              <p
                className="text-[11px] font-semibold uppercase tracking-[0.22em]"
                style={{ color: colors.accentDeep }}
              >
                Always Yours To Revisit
              </p>

              <p className="font-editorial text-2xl sm:text-3xl leading-snug">
                {gift.recipient.closingMessage ||
                  "Thank you for being such an extraordinary part of my life."}
              </p>

              <p
                className="font-handwritten text-4xl"
                style={{ color: colors.accentDeep }}
              >
                {gift.recipient.closingSignature || senderDisplay}
              </p>

              <PearlDivider />

              <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleReplay}
                  className="inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-xs font-medium transition-colors hover:opacity-85 cursor-pointer"
                  style={{
                    borderColor: colors.border,
                    backgroundColor: colors.background,
                    color: colors.accentDeep,
                  }}
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Replay From Beginning
                </button>
              </div>

              <div className="pt-4 flex flex-col items-center gap-1.5 opacity-65">
                <LoviqueMonogramSvg tone="dark" size={30} />
                <span className="font-brand text-[10px] tracking-[0.28em] uppercase">
                  Crafted with LOVIQUE
                </span>
              </div>
            </motion.footer>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
