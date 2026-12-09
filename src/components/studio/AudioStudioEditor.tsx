"use client";

import React, { useEffect, useRef, useState } from "react";
import { Mic, Music, Pause, Play, Square, Trash2, Upload } from "lucide-react";
import { AMBIENT_TRACKS, GentleAmbientPlayer } from "@/lib/audioEngine";
import { uploadPrivateMedia, validateAudioFile } from "@/lib/mediaValidation";
import { cn } from "@/lib/utils";
import type { AmbientTrackId, AudioConfig, GiftProject } from "@/types/gift";

export function AudioStudioEditor({
  gift,
  onChange,
}: {
  gift: GiftProject;
  onChange: (updater: (prev: GiftProject) => GiftProject) => void;
}) {
  const [previewTrack, setPreviewTrack] = useState<string | null>(null);
  const [recording, setRecording] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const synthRef = useRef<GentleAmbientPlayer | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  useEffect(() => {
    return () => {
      synthRef.current?.stop();
    };
  }, []);

  const audio = gift.audio;
  const updateAudio = (updater: (prev: AudioConfig) => AudioConfig) => {
    onChange((prev) => ({ ...prev, audio: updater(prev.audio) }));
  };

  const togglePreviewTrack = (trackId: Exclude<AmbientTrackId, "none" | "uploaded">) => {
    if (previewTrack === trackId) {
      synthRef.current?.stop();
      setPreviewTrack(null);
      return;
    }
    if (!synthRef.current) synthRef.current = new GentleAmbientPlayer();
    synthRef.current.start(trackId, audio.defaultVolume);
    setPreviewTrack(trackId);
  };

  const uploadMusic = async (file?: File) => {
    if (!file) return;
    setError(null);
    const check = validateAudioFile(file);
    if (!check.valid) {
      setError(check.error ?? "Invalid audio file.");
      return;
    }
    const uploaded = await uploadPrivateMedia(file, gift.id, "audio", file.name);
    updateAudio((a) => ({
      ...a,
      enabled: true,
      ambientTrack: "uploaded",
      uploadedTrackUrl: uploaded.url,
      uploadedTrackName: file.name,
      uploadedTrackMediaId: uploaded.mediaId,
    }));
  };

  const startVoiceRecord = async () => {
    setError(null);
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
        const uploaded = await uploadPrivateMedia(blob, gift.id, "audio", "personal-voice-message.webm");
        updateAudio((a) => ({
          ...a,
          enabled: true,
          voiceMessageUrl: uploaded.url,
          voiceMessageMediaId: uploaded.mediaId,
          voiceMessageTitle: a.voiceMessageTitle || "A Voice Message Just For You",
        }));
      };
      recorderRef.current = recorder;
      recorder.start();
      setRecording(true);
    } catch {
      setError("Microphone access was unavailable. You can upload an audio recording instead.");
    }
  };

  const uploadVoice = async (file?: File) => {
    if (!file) return;
    setError(null);
    const check = validateAudioFile(file);
    if (!check.valid) {
      setError(check.error ?? "Invalid audio file.");
      return;
    }
    const uploaded = await uploadPrivateMedia(file, gift.id, "audio", file.name);
    updateAudio((a) => ({
      ...a,
      enabled: true,
      voiceMessageUrl: uploaded.url,
      voiceMessageMediaId: uploaded.mediaId,
      voiceMessageTitle: a.voiceMessageTitle || file.name.replace(/\.[^.]+$/, ""),
    }));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-editorial text-xl font-medium text-[#49343E]">
            Music & Personal Voice Message
          </h3>
          <p className="text-xs sm:text-sm text-[#7B616E]">
            Choose a gentle built-in ambient melody or upload your own audio. Playback is always user-controlled—never unexpected autoplay.
          </p>
        </div>
        <label className="inline-flex items-center gap-2 rounded-full border border-[#EED2DE] bg-[#FFF9F4] px-3.5 py-1.5 text-xs font-medium text-[#63364B] cursor-pointer">
          <input
            type="checkbox"
            checked={audio.enabled}
            onChange={(e) => updateAudio((a) => ({ ...a, enabled: e.target.checked }))}
            className="accent-[#63364B]"
          />
          Enable Audio Controls
        </label>
      </div>

      {error && (
        <p className="rounded-2xl border border-[#E5B8CC] bg-[#FFF0F5] px-4 py-2.5 text-xs text-[#8C2F52]">
          {error}
        </p>
      )}

      {/* Built-in Original Ambient Melodies */}
      <div className="rounded-3xl border border-[#F0D7E1] bg-white p-5 space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#A34F72]">
            <Music className="h-3.5 w-3.5" /> Background Melody Selection
          </span>
          <button
            type="button"
            onClick={() => {
              synthRef.current?.stop();
              setPreviewTrack(null);
              updateAudio((a) => ({ ...a, ambientTrack: "none" }));
            }}
            className={cn(
              "rounded-full border px-3 py-1 text-xs cursor-pointer",
              audio.ambientTrack === "none"
                ? "bg-[#63364B] text-[#FFF9F4] border-[#63364B]"
                : "bg-[#FFF9F4] text-[#7B616E] border-[#EED2DE]"
            )}
          >
            Silent / No Music
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {AMBIENT_TRACKS.map((track) => {
            const selected = audio.ambientTrack === track.id;
            const isPlaying = previewTrack === track.id;
            return (
              <div
                key={track.id}
                className={cn(
                  "flex items-center justify-between gap-3 rounded-2xl border p-3.5 transition-all",
                  selected
                    ? "border-[#A34F72] bg-[#FCE8EF]/55"
                    : "border-[#F0D7E1] bg-[#FFF9F4]/60"
                )}
              >
                <button
                  type="button"
                  onClick={() => updateAudio((a) => ({ ...a, enabled: true, ambientTrack: track.id }))}
                  className="text-left flex-1 cursor-pointer"
                >
                  <p className="text-sm font-medium text-[#49343E]">{track.name}</p>
                  <p className="text-[11px] text-[#7B616E]">{track.mood}</p>
                </button>
                <button
                  type="button"
                  onClick={() => togglePreviewTrack(track.id)}
                  aria-label={isPlaying ? `Stop ${track.name}` : `Preview ${track.name}`}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#63364B] text-[#FFF9F4] hover:bg-[#7A425C] cursor-pointer"
                >
                  {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 ml-0.5" />}
                </button>
              </div>
            );
          })}
        </div>

        {/* Custom User-Uploaded Background Track */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-dashed border-[#DFB3C7] bg-[#FFF9F4] p-4">
          <div>
            <p className="text-xs font-medium text-[#49343E]">
              Or upload your own licensed / personal audio track
            </p>
            <p className="text-[11px] text-[#7B616E]">
              {audio.uploadedTrackName ? `Uploaded: ${audio.uploadedTrackName}` : "MP3, WAV, OGG, M4A (max 10 MB)"}
            </p>
          </div>
          <label className="inline-flex items-center gap-1.5 rounded-full border border-[#EED2DE] bg-white px-3.5 py-1.5 text-xs font-medium text-[#63364B] hover:bg-[#FCE8EF] cursor-pointer">
            <Upload className="h-3.5 w-3.5" /> Upload Track
            <input
              type="file"
              accept="audio/*"
              className="hidden"
              onChange={(e) => {
                uploadMusic(e.target.files?.[0]);
                e.target.value = "";
              }}
            />
          </label>
        </div>
      </div>

      {/* Dedicated Voice Message */}
      <div className="rounded-3xl border border-[#F0D7E1] bg-white p-5 space-y-4">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#A34F72]">
          <Mic className="h-3.5 w-3.5" /> Personal Voice Message
        </span>

        <input
          type="text"
          value={audio.voiceMessageTitle ?? ""}
          onChange={(e) => updateAudio((a) => ({ ...a, voiceMessageTitle: e.target.value }))}
          placeholder="Voice note title (e.g., Press play when you open your bouquet)"
          className="w-full rounded-xl border border-[#EED2DE] bg-[#FFF9F4] px-3.5 py-2 text-xs sm:text-sm text-[#49343E]"
        />

        <div className="flex flex-wrap items-center gap-2">
          {!recording ? (
            <button
              type="button"
              onClick={startVoiceRecord}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#63364B] px-4 py-2 text-xs font-medium text-[#FFF9F4] hover:bg-[#7A425C] cursor-pointer"
            >
              <Mic className="h-3.5 w-3.5" /> Record Voice Message
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                recorderRef.current?.stop();
                setRecording(false);
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#C45B85] px-4 py-2 text-xs font-medium text-white animate-pulse cursor-pointer"
            >
              <Square className="h-3.5 w-3.5 fill-current" /> Stop Recording
            </button>
          )}

          <label className="inline-flex items-center gap-1.5 rounded-full border border-[#EED2DE] bg-[#FFF9F4] px-4 py-2 text-xs font-medium text-[#63364B] hover:bg-[#FCE8EF] cursor-pointer">
            <Upload className="h-3.5 w-3.5" /> Upload Voice File
            <input
              type="file"
              accept="audio/*"
              className="hidden"
              onChange={(e) => {
                uploadVoice(e.target.files?.[0]);
                e.target.value = "";
              }}
            />
          </label>

          {audio.voiceMessageUrl && (
            <button
              type="button"
              onClick={() =>
                updateAudio((a) => ({
                  ...a,
                  voiceMessageUrl: undefined,
                  voiceMessageMediaId: undefined,
                }))
              }
              className="inline-flex items-center gap-1 rounded-full border border-[#F0D7E1] px-3 py-2 text-xs text-[#A34F72] hover:bg-[#FCE8EF] cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" /> Remove
            </button>
          )}
        </div>

        {audio.voiceMessageUrl && (
          <audio controls src={audio.voiceMessageUrl} className="w-full h-9" />
        )}
      </div>
    </div>
  );
}
