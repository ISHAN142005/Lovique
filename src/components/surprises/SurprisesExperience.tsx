"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  Clock,
  Compass,
  Cookie,
  Eye,
  Flower2,
  Heart,
  HelpCircle,
  MailOpen,
  Plus,
  Sparkles,
  Stars,
  Sun,
} from "lucide-react";
import type { InteractiveSurprisesConfig } from "@/types/gift";
import { cn } from "@/lib/utils";

/* 1. Scratch-to-Reveal Champagne Foil Canvas */
function ScratchRevealCard({
  prompt,
  hiddenMessage,
}: {
  prompt: string;
  hiddenMessage: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [revealed, setRevealed] = useState(false);
  const isDrawingRef = useRef(false);
  const scratchedCountRef = useRef(0);

  useEffect(() => {
    if (revealed) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    grad.addColorStop(0, "#E9D6C2");
    grad.addColorStop(0.5, "#F5C6D8");
    grad.addColorStop(1, "#DFC1A3");
    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#63364B";
    ctx.font = "500 13px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("Scratch gently across the foil", canvas.width / 2, canvas.height / 2 + 5);
  }, [revealed]);

  const scratchAt = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * canvas.width;
    const y = ((clientY - rect.top) / rect.height) * canvas.height;
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.fill();
    scratchedCountRef.current += 1;
    if (scratchedCountRef.current > 18) {
      setRevealed(true);
    }
  };

  return (
    <div className="rounded-[26px] border border-[#F0D7E1] bg-white p-6 shadow-lovique space-y-3">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#A34F72]">
          <Sparkles className="h-3.5 w-3.5" /> Scratch-to-Reveal
        </span>
        {!revealed && (
          <button
            type="button"
            onClick={() => setRevealed(true)}
            className="text-[11px] text-[#7B616E] underline hover:text-[#63364B] cursor-pointer"
          >
            Tap to reveal
          </button>
        )}
      </div>
      <p className="text-xs text-[#7B616E]">{prompt}</p>
      <div className="relative h-32 w-full overflow-hidden rounded-2xl border border-[#E9D6C2] bg-gradient-to-br from-[#FFF9F4] to-[#FCE8EF]/65 flex items-center justify-center p-4 text-center">
        <p className="font-editorial text-base sm:text-lg text-[#49343E] leading-snug">
          {hiddenMessage}
        </p>
        {!revealed && (
          <canvas
            ref={canvasRef}
            width={420}
            height={140}
            onPointerDown={(e) => {
              isDrawingRef.current = true;
              scratchAt(e.clientX, e.clientY);
            }}
            onPointerMove={(e) => {
              if (isDrawingRef.current) scratchAt(e.clientX, e.clientY);
            }}
            onPointerUp={() => {
              isDrawingRef.current = false;
            }}
            onPointerLeave={() => {
              isDrawingRef.current = false;
            }}
            className="absolute inset-0 h-full w-full touch-none cursor-crosshair"
            aria-label="Scratch off foil card"
          />
        )}
      </div>
    </div>
  );
}

/* 2. Countdown Card */
function CountdownCard({
  label,
  targetDate,
  completedMessage,
}: {
  label: string;
  targetDate: string;
  completedMessage: string;
}) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const targetMs = new Date(targetDate).getTime();
  const diff = Math.max(0, targetMs - now);
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const mins = Math.floor((diff % 3600000) / 60000);
  const secs = Math.floor((diff % 60000) / 1000);

  return (
    <div className="rounded-[26px] border border-[#F0D7E1] bg-white p-6 shadow-lovique space-y-4 text-center">
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#A34F72]">
        <Clock className="h-3.5 w-3.5" /> {label}
      </span>
      {diff <= 0 ? (
        <p className="font-editorial text-xl text-[#63364B]">{completedMessage}</p>
      ) : (
        <div className="grid grid-cols-4 gap-2">
          {[
            { v: days, l: "Days" },
            { v: hours, l: "Hours" },
            { v: mins, l: "Mins" },
            { v: secs, l: "Secs" },
          ].map((u) => (
            <div key={u.l} className="rounded-2xl bg-[#FFF9F4] border border-[#F0D7E1] py-3">
              <p className="font-brand text-2xl sm:text-3xl font-semibold text-[#63364B]">{u.v}</p>
              <p className="text-[10px] uppercase tracking-wider text-[#7B616E]">{u.l}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function SurprisesExperience({ surprises }: { surprises: InteractiveSurprisesConfig }) {
  // Interactive local states for all 15 modules
  const [jarIndex, setJarIndex] = useState<number | null>(null);
  const [openWhenActive, setOpenWhenActive] = useState<string | null>(null);
  const [heartUnlocked, setHeartUnlocked] = useState(false);
  const [cookieCracked, setCookieCracked] = useState(false);
  const [fortuneIdx, setFortuneIdx] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [wishes, setWishes] = useState<string[]>(surprises.wishWall.initialWishes);
  const [newWish, setNewWish] = useState("");
  const [activeStarIdx, setActiveStarIdx] = useState<number | null>(0);
  const [bloomedFlowers, setBloomedFlowers] = useState<Record<number, boolean>>({});
  const [butterflies, setButterflies] = useState<{ id: number; x: number; y: number }[]>([]);
  const [photoRevealed, setPhotoRevealed] = useState(false);
  const [scavengerUnlocked, setScavengerUnlocked] = useState<number>(0);

  const hasAnyEnabled = Object.values(surprises).some((m) => m.enabled);
  if (!hasAnyEnabled) return null;

  const drawCompliment = () => {
    const list = surprises.complimentJar.compliments;
    if (list.length === 0) return;
    setJarIndex((prev) => (prev === null ? 0 : (prev + 1) % list.length));
  };

  const crackCookie = () => {
    const list = surprises.fortuneCookie.fortunes;
    if (list.length === 0) return;
    if (cookieCracked) {
      setFortuneIdx((i) => (i + 1) % list.length);
    } else {
      setCookieCracked(true);
    }
  };

  const releaseButterflies = () => {
    const batch = Array.from({ length: 5 }).map((_, i) => ({
      id: Date.now() + i,
      x: 15 + ((i * 19 + Math.random() * 14) % 72),
      y: 20 + Math.random() * 45,
    }));
    setButterflies((prev) => [...prev.slice(-10), ...batch]);
  };

  const dailyNoteIndex = new Date().getDate() % Math.max(1, surprises.dailySurprise.notes.length);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* 1. Virtual Jar of Compliments */}
      {surprises.complimentJar.enabled && (
        <div className="rounded-[26px] border border-[#F0D7E1] bg-white p-6 shadow-lovique flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#A34F72]">
              <Sparkles className="h-3.5 w-3.5" /> {surprises.complimentJar.title}
            </span>
            <span className="text-[11px] text-[#7B616E]">
              {surprises.complimentJar.compliments.length} notes
            </span>
          </div>

          <div className="rounded-2xl bg-gradient-to-b from-[#FFF9F4] to-[#FCE8EF]/55 border border-[#F3DCE6] p-5 text-center min-h-[110px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              {jarIndex !== null && surprises.complimentJar.compliments[jarIndex] ? (
                <motion.p
                  key={jarIndex}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="font-brand italic text-lg sm:text-xl text-[#49343E]"
                >
                  &ldquo;{surprises.complimentJar.compliments[jarIndex]}&rdquo;
                </motion.p>
              ) : (
                <p className="text-sm text-[#7B616E]">
                  Tap below to pull a folded compliment slip from the glass jar.
                </p>
              )}
            </AnimatePresence>
          </div>

          <button
            type="button"
            onClick={drawCompliment}
            className="w-full rounded-full bg-[#63364B] py-2.5 text-xs font-medium text-[#FFF9F4] hover:bg-[#7A425C] transition-colors cursor-pointer"
          >
            {jarIndex === null ? "Pick a Compliment Note" : "Draw Another Note"}
          </button>
        </div>
      )}

      {/* 2. "Open When You Miss Me" Letters */}
      {surprises.openWhenLetters.enabled && surprises.openWhenLetters.items.length > 0 && (
        <div className="rounded-[26px] border border-[#F0D7E1] bg-white p-6 shadow-lovique space-y-4">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#A34F72]">
            <MailOpen className="h-3.5 w-3.5" /> Open When... Envelopes
          </span>
          <div className="space-y-2.5">
            {surprises.openWhenLetters.items.map((item) => {
              const isOpen = openWhenActive === item.id;
              return (
                <div key={item.id} className="rounded-2xl border border-[#F0D7E1] bg-[#FFF9F4] overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenWhenActive(isOpen ? null : item.id)}
                    className="flex w-full items-center justify-between px-4 py-3 text-left text-sm font-medium text-[#49343E] hover:bg-[#FCE8EF]/55 cursor-pointer"
                  >
                    <span>{item.prompt}</span>
                    <span className="text-[11px] text-[#A34F72]">{isOpen ? "Close" : "Open"}</span>
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="border-t border-[#F0D7E1] bg-white px-4 py-3 text-sm leading-relaxed text-[#7B616E]"
                      >
                        {item.message}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 3. Heart Secret Message */}
      {surprises.heartSecret.enabled && (
        <div className="rounded-[26px] border border-[#F0D7E1] bg-white p-6 shadow-lovique text-center space-y-4">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#A34F72]">
            <Heart className="h-3.5 w-3.5" /> Secret Heart Note
          </span>
          <p className="text-xs text-[#7B616E]">{surprises.heartSecret.prompt}</p>
          <motion.button
            type="button"
            whileTap={{ scale: 0.9 }}
            whileHover={{ scale: 1.06 }}
            onClick={() => setHeartUnlocked((u) => !u)}
            aria-pressed={heartUnlocked}
            className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#FCE8EF] text-[#C45B85] shadow-lovique border border-[#F0C8D9] cursor-pointer"
          >
            <Heart className={cn("h-9 w-9 transition-all", heartUnlocked && "fill-[#C45B85] scale-110")} />
          </motion.button>
          <AnimatePresence>
            {heartUnlocked && (
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="font-brand italic text-lg text-[#49343E] bg-[#FFF9F4] rounded-2xl p-4 border border-[#F0D7E1]"
              >
                &ldquo;{surprises.heartSecret.secretMessage}&rdquo;
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* 4. Scratch-to-Reveal */}
      {surprises.scratchReveal.enabled && (
        <ScratchRevealCard
          prompt={surprises.scratchReveal.prompt}
          hiddenMessage={surprises.scratchReveal.hiddenMessage}
        />
      )}

      {/* 5. Daily Surprise */}
      {surprises.dailySurprise.enabled && surprises.dailySurprise.notes.length > 0 && (
        <div className="rounded-[26px] border border-[#F0D7E1] bg-gradient-to-br from-[#FFF9F4] to-[#FFF1E8] p-6 shadow-lovique space-y-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#A34F72]">
            <Sun className="h-3.5 w-3.5" /> {surprises.dailySurprise.heading}
          </span>
          <p className="font-editorial text-xl text-[#49343E]">
            {surprises.dailySurprise.notes[dailyNoteIndex]}
          </p>
          <p className="text-[11px] text-[#7B616E]">Refreshes gently each new calendar day.</p>
        </div>
      )}

      {/* 6. Countdown */}
      {surprises.countdown.enabled && (
        <CountdownCard
          label={surprises.countdown.label}
          targetDate={surprises.countdown.targetDate}
          completedMessage={surprises.countdown.completedMessage}
        />
      )}

      {/* 7. Digital Fortune Cookie */}
      {surprises.fortuneCookie.enabled && surprises.fortuneCookie.fortunes.length > 0 && (
        <div className="rounded-[26px] border border-[#F0D7E1] bg-white p-6 shadow-lovique text-center space-y-4">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#A34F72]">
            <Cookie className="h-3.5 w-3.5" /> Digital Fortune Cookie
          </span>
          <div className="rounded-2xl bg-[#FFF7EC] border border-[#E9D6C2] p-5">
            {cookieCracked ? (
              <motion.p
                key={fortuneIdx}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="font-brand italic text-lg text-[#49343E]"
              >
                &ldquo;{surprises.fortuneCookie.fortunes[fortuneIdx]}&rdquo;
              </motion.p>
            ) : (
              <p className="text-sm text-[#7B616E]">Tap to crack open a golden fortune cookie.</p>
            )}
          </div>
          <button
            type="button"
            onClick={crackCookie}
            className="rounded-full border border-[#E9D6C2] bg-[#FFF1E8] px-5 py-2 text-xs font-medium text-[#63364B] hover:bg-[#E9D6C2]/60 cursor-pointer"
          >
            {cookieCracked ? "Crack Another Fortune" : "Crack Cookie"}
          </button>
        </div>
      )}

      {/* 8. Reasons I Appreciate You List */}
      {surprises.reasonsList.enabled && surprises.reasonsList.reasons.length > 0 && (
        <div className="rounded-[26px] border border-[#F0D7E1] bg-white p-6 shadow-lovique space-y-4">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#A34F72]">
            <Heart className="h-3.5 w-3.5" /> {surprises.reasonsList.title}
          </span>
          <ol className="space-y-2.5">
            {surprises.reasonsList.reasons.map((reason, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 rounded-2xl bg-[#FFF9F4] border border-[#F3DCE6] px-4 py-3 text-sm text-[#49343E]"
              >
                <span className="font-brand text-lg font-semibold text-[#A34F72] leading-none mt-0.5">
                  0{idx + 1}
                </span>
                <span>{reason}</span>
              </li>
            ))}
          </ol>
        </div>
      )}

      {/* 9. Digital Starry Sky */}
      {surprises.starrySky.enabled && surprises.starrySky.starMessages.length > 0 && (
        <div className="rounded-[26px] border border-[#5B354D] bg-gradient-to-b from-[#3B2133] to-[#522D45] p-6 text-[#FFF9F4] shadow-lovique-lg space-y-4">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F5C6D8]">
              <Stars className="h-3.5 w-3.5" /> {surprises.starrySky.constellationName}
            </span>
            <span className="text-[11px] text-[#E9D6C2]">Tap any star</span>
          </div>

          <div className="relative h-40 rounded-2xl border border-white/15 bg-black/20 overflow-hidden">
            {surprises.starrySky.starMessages.map((msg, idx) => {
              const positions = [
                { left: "18%", top: "30%" },
                { left: "42%", top: "58%" },
                { left: "66%", top: "28%" },
                { left: "82%", top: "62%" },
                { left: "30%", top: "75%" },
              ];
              const pos = positions[idx % positions.length];
              const selected = activeStarIdx === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveStarIdx(idx)}
                  aria-label={`Star ${idx + 1}`}
                  style={{ left: pos.left, top: pos.top }}
                  className={cn(
                    "absolute -translate-x-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full transition-transform cursor-pointer",
                    selected ? "scale-125 bg-[#F5C6D8]/30" : "hover:scale-110"
                  )}
                >
                  <span
                    className={cn(
                      "h-2.5 w-2.5 rounded-full shadow-[0_0_12px_#FFF9F4]",
                      selected ? "bg-[#F5C6D8]" : "bg-[#FFF9F4]"
                    )}
                  />
                </button>
              );
            })}
          </div>

          <p className="font-brand italic text-lg text-center text-[#FCE8EF] min-h-[28px]">
            {activeStarIdx !== null
              ? `"${surprises.starrySky.starMessages[activeStarIdx]}"`
              : "Tap a glowing star to read its message."}
          </p>
        </div>
      )}

      {/* 10. Click-to-Release Butterfly Meadow */}
      {surprises.butterflyRelease.enabled && (
        <div
          onClick={releaseButterflies}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") releaseButterflies();
          }}
          className="relative overflow-hidden rounded-[26px] border border-[#E5D4F3] bg-gradient-to-br from-[#FAF7FE] via-[#FCE8EF]/55 to-[#FFF9F4] p-6 shadow-lovique min-h-[210px] flex flex-col items-center justify-center text-center cursor-pointer select-none"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A34F72]">
            Butterfly Meadow
          </span>
          <p className="mt-2 font-editorial text-lg text-[#49343E] max-w-xs">
            {surprises.butterflyRelease.whisperMessage}
          </p>
          <span className="mt-3 rounded-full bg-white/85 px-3.5 py-1 text-[11px] font-medium text-[#63364B]">
            Tap anywhere here ({butterflies.length} released)
          </span>

          {butterflies.map((b) => (
            <motion.svg
              key={b.id}
              width="24"
              height="20"
              viewBox="0 0 24 20"
              fill="none"
              style={{ left: `${b.x}%`, top: `${b.y}%` }}
              className="pointer-events-none absolute"
              initial={{ opacity: 0, scale: 0.4, y: 18 }}
              animate={{ opacity: [0, 1, 0.9, 0], scale: 1, y: -90, x: [0, 18, -14, 12] }}
              transition={{ duration: 3.4, ease: "easeOut" }}
            >
              <ellipse cx="7" cy="8" rx="6" ry="5" fill="#F5C6D8" />
              <ellipse cx="17" cy="8" rx="6" ry="5" fill="#E9DDF8" />
              <ellipse cx="8" cy="14" rx="4" ry="3.5" fill="#EFA7C5" />
              <ellipse cx="16" cy="14" rx="4" ry="3.5" fill="#D8C0F5" />
              <line x1="12" y1="4" x2="12" y2="16" stroke="#63364B" strokeWidth="1.4" />
            </motion.svg>
          ))}
        </div>
      )}

      {/* 11. Virtual Blooming Garden */}
      {surprises.bloomingGarden.enabled && surprises.bloomingGarden.flowerNotes.length > 0 && (
        <div className="rounded-[26px] border border-[#F0D7E1] bg-white p-6 shadow-lovique space-y-4">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#A34F72]">
            <Flower2 className="h-3.5 w-3.5" /> Virtual Blooming Garden
          </span>
          <p className="text-xs text-[#7B616E]">{surprises.bloomingGarden.gardenMessage}</p>
          <div className="grid grid-cols-2 gap-3">
            {surprises.bloomingGarden.flowerNotes.map((note, idx) => {
              const bloomed = Boolean(bloomedFlowers[idx]);
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setBloomedFlowers((prev) => ({ ...prev, [idx]: true }))}
                  className={cn(
                    "rounded-2xl border p-4 text-center transition-all cursor-pointer",
                    bloomed
                      ? "border-[#E5B8CC] bg-[#FCE8EF]/45"
                      : "border-[#EFE1D6] bg-[#FFF9F4] hover:border-[#E5B8CC]"
                  )}
                >
                  <Flower2
                    className={cn(
                      "mx-auto h-6 w-6 transition-transform duration-500",
                      bloomed ? "text-[#C45B85] scale-125 rotate-12" : "text-[#9BB09A]"
                    )}
                  />
                  <p className="mt-2 text-xs text-[#49343E]">
                    {bloomed ? note : "Tap seed to bloom"}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* 12. Wish Wall */}
      {surprises.wishWall.enabled && (
        <div className="rounded-[26px] border border-[#F0D7E1] bg-white p-6 shadow-lovique space-y-4">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#A34F72]">
            <Sparkles className="h-3.5 w-3.5" /> {surprises.wishWall.title}
          </span>
          <div className="flex flex-wrap gap-2">
            {wishes.map((w, idx) => (
              <span
                key={idx}
                className="rounded-2xl bg-[#FFF9F4] border border-[#EED2DE] px-3.5 py-2 text-xs text-[#49343E]"
              >
                ✦ {w}
              </span>
            ))}
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!newWish.trim()) return;
              setWishes((prev) => [...prev, newWish.trim()]);
              setNewWish("");
            }}
            className="flex gap-2"
          >
            <input
              type="text"
              value={newWish}
              onChange={(e) => setNewWish(e.target.value)}
              placeholder="Pin a wish of your own..."
              className="flex-1 rounded-full border border-[#EED2DE] bg-[#FFF9F4] px-3.5 py-2 text-xs text-[#49343E] focus:border-[#A34F72] focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1 rounded-full bg-[#63364B] px-3.5 py-2 text-xs font-medium text-[#FFF9F4] hover:bg-[#7A425C] cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" /> Add
            </button>
          </form>
        </div>
      )}

      {/* 13. Memory Quiz */}
      {surprises.memoryQuiz.enabled && surprises.memoryQuiz.questions.length > 0 && (
        <div className="rounded-[26px] border border-[#F0D7E1] bg-white p-6 shadow-lovique space-y-4">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#A34F72]">
            <HelpCircle className="h-3.5 w-3.5" /> {surprises.memoryQuiz.title}
          </span>
          <div className="space-y-4">
            {surprises.memoryQuiz.questions.map((q) => {
              const picked = quizAnswers[q.id];
              const answered = picked !== undefined;
              return (
                <div key={q.id} className="rounded-2xl bg-[#FFF9F4] border border-[#F0D7E1] p-4 space-y-2.5">
                  <p className="text-sm font-medium text-[#49343E]">{q.question}</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {q.options.map((opt, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setQuizAnswers((prev) => ({ ...prev, [q.id]: idx }))}
                        className={cn(
                          "rounded-xl border px-3 py-2 text-left text-xs transition-all cursor-pointer",
                          answered && idx === q.correctIndex
                            ? "border-[#84A886] bg-[#EDF5EE] text-[#355537] font-medium"
                            : answered && picked === idx
                            ? "border-[#C45B85] bg-[#FCE8EF] text-[#63364B]"
                            : "border-[#EED2DE] bg-white text-[#49343E] hover:bg-[#FCE8EF]/40"
                        )}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                  {answered && (
                    <p className="text-xs text-[#A34F72] italic pt-1">{q.revealNote}</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 14. Surprise Photo Reveal */}
      {surprises.surprisePhotoReveal.enabled && (
        <div className="rounded-[26px] border border-[#F0D7E1] bg-white p-6 shadow-lovique space-y-3 text-center">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#A34F72]">
            <Eye className="h-3.5 w-3.5" /> Surprise Photo Reveal
          </span>
          {!photoRevealed ? (
            <button
              type="button"
              onClick={() => setPhotoRevealed(true)}
              className="w-full h-44 rounded-2xl bg-gradient-to-br from-[#63364B] to-[#A34F72] text-[#FFF9F4] flex flex-col items-center justify-center gap-2 cursor-pointer"
            >
              <Sparkles className="h-6 w-6 text-[#F5C6D8]" />
              <span className="font-editorial text-lg">{surprises.surprisePhotoReveal.teaser}</span>
              <span className="text-[11px] text-[#FCE8EF]">Tap to lift the velvet veil</span>
            </button>
          ) : (
            <div className="space-y-2">
              {surprises.surprisePhotoReveal.photoUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={surprises.surprisePhotoReveal.photoUrl}
                  alt={surprises.surprisePhotoReveal.caption}
                  className="w-full max-h-56 object-cover rounded-2xl"
                />
              ) : (
                <div className="h-40 rounded-2xl bg-gradient-to-br from-[#FCE8EF] to-[#E9DDF8] flex items-center justify-center p-4">
                  <p className="font-handwritten text-3xl text-[#63364B]">
                    {surprises.surprisePhotoReveal.caption || "A cherished memory!"}
                  </p>
                </div>
              )}
              <p className="text-xs text-[#7B616E]">{surprises.surprisePhotoReveal.caption}</p>
            </div>
          )}
        </div>
      )}

      {/* 15. Mini Scavenger Hunt */}
      {surprises.scavengerHunt.enabled && surprises.scavengerHunt.steps.length > 0 && (
        <div className="rounded-[26px] border border-[#F0D7E1] bg-white p-6 shadow-lovique space-y-4">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#A34F72]">
            <Compass className="h-3.5 w-3.5" /> {surprises.scavengerHunt.title}
          </span>
          <div className="space-y-3">
            {surprises.scavengerHunt.steps.map((st, idx) => {
              const unlocked = idx < scavengerUnlocked;
              const isCurrent = idx === scavengerUnlocked;
              return (
                <div
                  key={st.id}
                  className="rounded-2xl border border-[#F0D7E1] bg-[#FFF9F4] p-4 space-y-2"
                >
                  <div className="flex items-center justify-between text-xs text-[#A34F72]">
                    <span>Clue {idx + 1}</span>
                    {unlocked && <CheckCircle2 className="h-4 w-4 text-[#6B9470]" />}
                  </div>
                  <p className="text-sm font-medium text-[#49343E]">{st.clue}</p>
                  {unlocked ? (
                    <p className="text-xs text-[#7B616E] italic">{st.secretReveal}</p>
                  ) : isCurrent ? (
                    <div className="flex items-center justify-between pt-1">
                      <span className="text-[11px] text-[#7B616E]">Hint: {st.answerHint}</span>
                      <button
                        type="button"
                        onClick={() => setScavengerUnlocked((n) => n + 1)}
                        className="rounded-full bg-[#63364B] px-3.5 py-1 text-[11px] font-medium text-[#FFF9F4] cursor-pointer"
                      >
                        Reveal Clue
                      </button>
                    </div>
                  ) : (
                    <p className="text-[11px] text-[#A38A96]">Unlock previous clue first</p>
                  )}
                </div>
              );
            })}
            {scavengerUnlocked >= surprises.scavengerHunt.steps.length && (
              <div className="rounded-2xl bg-[#FCE8EF] border border-[#E5B8CC] p-4 text-center">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A34F72]">
                  Final Treasure Unlocked
                </p>
                <p className="mt-1 font-editorial text-base text-[#49343E]">
                  {surprises.scavengerHunt.finalReward}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
