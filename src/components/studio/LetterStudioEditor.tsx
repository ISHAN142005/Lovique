"use client";

import React, { useRef, useState } from "react";
import { Mic, Square, Trash2, Upload, Wand2 } from "lucide-react";
import {
  ENVELOPE_STYLES,
  InteractiveEnvelopeLetter,
  STATIONERY_STYLES,
} from "@/components/letter/InteractiveEnvelopeLetter";
import { uploadPrivateMedia, validateAudioFile } from "@/lib/mediaValidation";
import { cn } from "@/lib/utils";
import type {
  EnvelopeStyleId,
  GiftProject,
  LetterConfig,
  LetterFontId,
  StationeryId,
  WaxSealId,
} from "@/types/gift";

const OPTIONAL_TEMPLATES = [
  {
    label: "Warm & Tender",
    salutation: "Dearest,",
    body: "I wanted to pause everything and give you a little keepsake you can come back to whenever you need a smile.\n\nThank you for making ordinary moments feel so warm, calm, and unforgettable.",
    closing: "Always with love,",
  },
  {
    label: "Best Friend Note",
    salutation: "To my favorite person,",
    body: "Thank you for every late-night laugh, every honest pep talk, and every memory we still bring up years later.\n\nLife is infinitely brighter with you in my corner.",
    closing: "Forever grateful for you,",
  },
  {
    label: "Heartfelt Family",
    salutation: "With all my gratitude,",
    body: "Sometimes we get so busy that we forget to say the simplest things out loud: thank you for your kindness, your patience, and the quiet love you give every single day.",
    closing: "Love always,",
  },
  {
    label: "Sincere Apology",
    salutation: "From the heart,",
    body: "I am truly sorry for how I handled things, and I never want you to doubt how deeply I value you. Thank you for your grace—I am committed to showing up better for you.",
    closing: "Sincerely,",
  },
];

const WAX_COLORS = ["#A34F72", "#63364B", "#C45B85", "#B88C5A", "#7E4A82", "#8E3B46"];

const WAX_SEALS: { id: WaxSealId; label: string }[] = [
  { id: "lq-monogram", label: "LQ Monogram" },
  { id: "rose-crest", label: "Botanical Flower" },
  { id: "heart-botanical", label: "Classic Heart" },
  { id: "bow-emblem", label: "Eternity Ribbon" },
  { id: "star-seal", label: "Starlight Crest" },
];

const FONT_OPTIONS: { id: LetterFontId; label: string }[] = [
  { id: "allura", label: "Handwritten Script" },
  { id: "cormorant", label: "Editorial Italic" },
  { id: "playfair", label: "Book Serif" },
  { id: "dm-sans", label: "Clean Modern" },
];

interface LetterStudioEditorProps {
  gift: GiftProject;
  onChange: (updater: (prev: GiftProject) => GiftProject) => void;
}

export function LetterStudioEditor({ gift, onChange }: LetterStudioEditorProps) {
  const [recording, setRecording] = useState(false);
  const [audioError, setAudioError] = useState<string | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  const letter = gift.letter;

  const updateLetter = (updater: (prev: LetterConfig) => LetterConfig) => {
    onChange((prev) => ({
      ...prev,
      letter: updater(prev.letter),
    }));
  };

  const startRecording = async () => {
    setAudioError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      chunksRef.current = [];
      recorder.ondataavailable = (ev) => {
        if (ev.data.size > 0) chunksRef.current.push(ev.data);
      };
      recorder.onstop = async () => {
        stream.getTracks().forEach((t) => t.stop());
        const blob = new Blob(chunksRef.current, { type: recorder.mimeType || "audio/webm" });
        const uploaded = await uploadPrivateMedia(blob, gift.id, "audio", "letter-voice-note.webm");
        updateLetter((l) => ({
          ...l,
          voiceNoteUrl: uploaded.url,
          voiceNoteMediaId: uploaded.mediaId,
        }));
      };
      mediaRecorderRef.current = recorder;
      recorder.start();
      setRecording(true);
    } catch {
      setAudioError("Microphone access was unavailable or denied. You can also upload an audio file instead.");
    }
  };

  const stopRecording = () => {
    mediaRecorderRef.current?.stop();
    setRecording(false);
  };

  const handleAudioUpload = async (file?: File) => {
    if (!file) return;
    setAudioError(null);
    const check = validateAudioFile(file);
    if (!check.valid) {
      setAudioError(check.error ?? "Invalid audio file.");
      return;
    }
    const uploaded = await uploadPrivateMedia(file, gift.id, "audio", file.name);
    updateLetter((l) => ({
      ...l,
      voiceNoteUrl: uploaded.url,
      voiceNoteMediaId: uploaded.mediaId,
    }));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-editorial text-xl font-medium text-[#49343E]">
            Love Letter & Personal Message Studio
          </h3>
          <p className="text-xs sm:text-sm text-[#7B616E]">
            Choose paper texture, envelope liner, wax seal, typography, and optional voice recording—completely customizable.
          </p>
        </div>
        <label className="inline-flex items-center gap-2 rounded-full border border-[#EED2DE] bg-[#FFF9F4] px-3.5 py-1.5 text-xs font-medium text-[#63364B] cursor-pointer">
          <input
            type="checkbox"
            checked={letter.enabled}
            onChange={(e) => updateLetter((l) => ({ ...l, enabled: e.target.checked }))}
            className="accent-[#63364B]"
          />
          Include Letter
        </label>
      </div>

      {!letter.enabled ? (
        <div className="rounded-3xl border border-dashed border-[#E5C5D4] bg-[#FFF9F4] p-8 text-center text-sm text-[#7B616E]">
          The Personal Letter section is hidden. Toggle &ldquo;Include Letter&rdquo; above to write a message.
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Editor Controls */}
          <div className="lg:col-span-6 space-y-4">
            {/* Optional Editable Inspiration Prompts */}
            <div className="rounded-3xl border border-[#F0D7E1] bg-[#FFF9F4]/70 p-4">
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#A34F72] mb-2">
                <Wand2 className="h-3.5 w-3.5" /> Optional Starter Prompts
              </p>
              <div className="flex flex-wrap gap-1.5">
                {OPTIONAL_TEMPLATES.map((tpl) => (
                  <button
                    key={tpl.label}
                    type="button"
                    onClick={() =>
                      updateLetter((l) => ({
                        ...l,
                        salutation: tpl.salutation,
                        body: tpl.body,
                        closing: tpl.closing,
                      }))
                    }
                    className="rounded-full border border-[#EED2DE] bg-white px-3 py-1 text-xs text-[#63364B] hover:bg-[#FCE8EF] cursor-pointer"
                  >
                    {tpl.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Letter Writing Form */}
            <div className="rounded-3xl border border-[#F0D7E1] bg-white p-4 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-[#63364B]">Salutation</label>
                  <input
                    type="text"
                    value={letter.salutation}
                    onChange={(e) => updateLetter((l) => ({ ...l, salutation: e.target.value }))}
                    placeholder="Dearest Clara,"
                    className="mt-1 w-full rounded-xl border border-[#EED2DE] bg-[#FFF9F4] px-3 py-2 text-sm text-[#49343E] focus:border-[#A34F72] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#63364B]">Typography</label>
                  <select
                    value={letter.font}
                    onChange={(e) => updateLetter((l) => ({ ...l, font: e.target.value as LetterFontId }))}
                    className="mt-1 w-full rounded-xl border border-[#EED2DE] bg-[#FFF9F4] px-3 py-2 text-sm text-[#49343E] focus:border-[#A34F72] focus:outline-none"
                  >
                    {FONT_OPTIONS.map((f) => (
                      <option key={f.id} value={f.id}>
                        {f.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#63364B]">Your Message</label>
                <textarea
                  rows={6}
                  value={letter.body}
                  onChange={(e) => updateLetter((l) => ({ ...l, body: e.target.value }))}
                  placeholder="Write completely in your own voice..."
                  className="mt-1 w-full rounded-2xl border border-[#EED2DE] bg-[#FFF9F4] px-3.5 py-2.5 text-sm leading-relaxed text-[#49343E] focus:border-[#A34F72] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-[#63364B]">Closing</label>
                  <input
                    type="text"
                    value={letter.closing}
                    onChange={(e) => updateLetter((l) => ({ ...l, closing: e.target.value }))}
                    placeholder="Always yours,"
                    className="mt-1 w-full rounded-xl border border-[#EED2DE] bg-[#FFF9F4] px-3 py-2 text-sm text-[#49343E] focus:border-[#A34F72] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#63364B]">Custom Signature</label>
                  <input
                    type="text"
                    value={letter.signature}
                    onChange={(e) => updateLetter((l) => ({ ...l, signature: e.target.value }))}
                    placeholder={gift.recipient.senderName || "Your name"}
                    className="mt-1 w-full rounded-xl border border-[#EED2DE] bg-[#FFF9F4] px-3 py-2 text-sm text-[#49343E] focus:border-[#A34F72] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Stationery, Envelope & Wax Seal Styling */}
            <div className="rounded-3xl border border-[#F0D7E1] bg-white p-4 space-y-4">
              <div>
                <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#A34F72] mb-2">
                  Paper Stationery
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {(Object.entries(STATIONERY_STYLES) as [StationeryId, (typeof STATIONERY_STYLES)[StationeryId]][]).map(
                    ([id, st]) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => updateLetter((l) => ({ ...l, stationery: id }))}
                        className={cn(
                          "rounded-full border px-3 py-1 text-xs cursor-pointer",
                          letter.stationery === id
                            ? "bg-[#63364B] text-[#FFF9F4] border-[#63364B]"
                            : "bg-[#FFF9F4] text-[#63364B] border-[#EED2DE]"
                        )}
                      >
                        {st.name}
                      </button>
                    )
                  )}
                </div>
              </div>

              <div>
                <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#A34F72] mb-2">
                  Envelope Style
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {(Object.entries(ENVELOPE_STYLES) as [EnvelopeStyleId, (typeof ENVELOPE_STYLES)[EnvelopeStyleId]][]).map(
                    ([id, env]) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => updateLetter((l) => ({ ...l, envelope: id }))}
                        className={cn(
                          "rounded-full border px-3 py-1 text-xs cursor-pointer",
                          letter.envelope === id
                            ? "bg-[#63364B] text-[#FFF9F4] border-[#63364B]"
                            : "bg-[#FFF9F4] text-[#63364B] border-[#EED2DE]"
                        )}
                      >
                        {env.name}
                      </button>
                    )
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#A34F72] mb-1.5">
                    Wax Seal Emblem
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {WAX_SEALS.map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => updateLetter((l) => ({ ...l, waxSeal: s.id }))}
                        className={cn(
                          "rounded-full border px-2.5 py-1 text-[11px] cursor-pointer",
                          letter.waxSeal === s.id
                            ? "bg-[#FCE8EF] text-[#63364B] border-[#A34F72] font-medium"
                            : "bg-[#FFF9F4] text-[#7B616E] border-[#EED2DE]"
                        )}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#A34F72] mb-1.5">
                    Wax Shade
                  </span>
                  <div className="flex items-center gap-1.5">
                    {WAX_COLORS.map((hex) => (
                      <button
                        key={hex}
                        type="button"
                        aria-label={`Wax shade ${hex}`}
                        onClick={() => updateLetter((l) => ({ ...l, waxColor: hex }))}
                        className={cn(
                          "h-6 w-6 rounded-full border-2 cursor-pointer",
                          letter.waxColor === hex ? "border-[#49343E] scale-110" : "border-white"
                        )}
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Optional Voice Note Attachment */}
            <div className="rounded-3xl border border-[#F0D7E1] bg-white p-4 space-y-3">
              <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#A34F72]">
                Optional Voice Recording Attachment
              </span>
              <div className="flex flex-wrap items-center gap-2">
                {!recording ? (
                  <button
                    type="button"
                    onClick={startRecording}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#63364B] px-4 py-2 text-xs font-medium text-[#FFF9F4] hover:bg-[#7A425C] cursor-pointer"
                  >
                    <Mic className="h-3.5 w-3.5" /> Record Voice Note
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={stopRecording}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#C45B85] px-4 py-2 text-xs font-medium text-white animate-pulse cursor-pointer"
                  >
                    <Square className="h-3.5 w-3.5 fill-current" /> Stop Recording
                  </button>
                )}

                <label className="inline-flex items-center gap-1.5 rounded-full border border-[#EED2DE] bg-[#FFF9F4] px-4 py-2 text-xs font-medium text-[#63364B] hover:bg-[#FCE8EF] cursor-pointer">
                  <Upload className="h-3.5 w-3.5" /> Upload Audio
                  <input
                    type="file"
                    accept="audio/*"
                    className="hidden"
                    onChange={(e) => {
                      handleAudioUpload(e.target.files?.[0]);
                      e.target.value = "";
                    }}
                  />
                </label>

                {letter.voiceNoteUrl && (
                  <button
                    type="button"
                    onClick={() =>
                      updateLetter((l) => ({ ...l, voiceNoteUrl: undefined, voiceNoteMediaId: undefined }))
                    }
                    className="inline-flex items-center gap-1 rounded-full border border-[#F0D7E1] px-3 py-2 text-xs text-[#A34F72] hover:bg-[#FCE8EF] cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" /> Remove
                  </button>
                )}
              </div>
              {audioError && <p className="text-xs text-[#A34F72]">{audioError}</p>}
              {letter.voiceNoteUrl && (
                <audio controls src={letter.voiceNoteUrl} className="w-full h-9" />
              )}
            </div>
          </div>

          {/* Right Live Interactive Envelope & Letter Preview */}
          <div className="lg:col-span-6 lg:sticky lg:top-36 rounded-3xl border border-[#F0D7E1] bg-gradient-to-b from-[#FFF9F4] to-[#FCE8EF]/45 p-5 sm:p-7">
            <p className="mb-4 text-center text-[11px] uppercase tracking-[0.18em] text-[#A34F72]">
              Interactive Envelope & Stationery Preview
            </p>
            <InteractiveEnvelopeLetter
              letter={letter}
              recipientName={gift.recipient.name || "Clara"}
              senderName={gift.recipient.senderName || "You"}
              defaultOpen
            />
          </div>
        </div>
      )}
    </div>
  );
}
