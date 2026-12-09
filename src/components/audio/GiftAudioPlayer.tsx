"use client";

import React, { useEffect, useRef, useState } from "react";
import { Mic, Music, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { AMBIENT_TRACKS, GentleAmbientPlayer } from "@/lib/audioEngine";
import type { AudioConfig } from "@/types/gift";

export function GiftAudioPlayer({ audio }: { audio: AudioConfig }) {
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(audio.defaultVolume ?? 0.45);
  const synthRef = useRef<GentleAmbientPlayer | null>(null);
  const htmlAudioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audioEl = htmlAudioRef.current;
    return () => {
      synthRef.current?.stop();
      audioEl?.pause();
    };
  }, []);

  if (!audio.enabled || (audio.ambientTrack === "none" && !audio.voiceMessageUrl)) {
    return null;
  }

  const isUploaded = audio.ambientTrack === "uploaded" && Boolean(audio.uploadedTrackUrl);
  const trackMeta = AMBIENT_TRACKS.find((t) => t.id === audio.ambientTrack);
  const trackLabel = isUploaded
    ? audio.uploadedTrackName || "Custom Melody"
    : trackMeta?.name || "Ambient Music";

  const togglePlay = () => {
    if (audio.ambientTrack === "none") return;

    if (isUploaded) {
      const el = htmlAudioRef.current;
      if (!el) return;
      if (playing) {
        el.pause();
        setPlaying(false);
      } else {
        el.volume = muted ? 0 : volume;
        el.play().then(() => setPlaying(true)).catch(() => {});
      }
      return;
    }

    if (playing) {
      synthRef.current?.stop();
      setPlaying(false);
    } else {
      if (!synthRef.current) synthRef.current = new GentleAmbientPlayer();
      synthRef.current.setMuted(muted);
      synthRef.current.start(
        audio.ambientTrack as Exclude<AudioConfig["ambientTrack"], "none" | "uploaded">,
        volume
      );
      setPlaying(true);
    }
  };

  const handleVolume = (nextVol: number) => {
    setVolume(nextVol);
    synthRef.current?.setVolume(nextVol);
    if (htmlAudioRef.current) {
      htmlAudioRef.current.volume = muted ? 0 : nextVol;
    }
  };

  const toggleMute = () => {
    const nextMuted = !muted;
    setMuted(nextMuted);
    synthRef.current?.setMuted(nextMuted);
    if (htmlAudioRef.current) {
      htmlAudioRef.current.muted = nextMuted;
    }
  };

  return (
    <div className="space-y-3">
      {audio.ambientTrack !== "none" && (
        <div className="inline-flex flex-wrap items-center gap-3 rounded-full border border-[#EED2DE] bg-white/92 backdrop-blur-md px-4 py-2 shadow-lovique">
          {isUploaded && audio.uploadedTrackUrl && (
            <audio ref={htmlAudioRef} src={audio.uploadedTrackUrl} loop />
          )}
          <button
            type="button"
            onClick={togglePlay}
            aria-label={playing ? "Pause background music" : "Play background music"}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-[#63364B] text-[#FFF9F4] hover:bg-[#7A425C] cursor-pointer"
          >
            {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 ml-0.5" />}
          </button>

          <div className="text-left pr-1">
            <p className="flex items-center gap-1 text-[11px] font-medium text-[#49343E] leading-none">
              <Music className="h-3 w-3 text-[#A34F72]" />
              {trackLabel}
            </p>
            <p className="text-[10px] text-[#7B616E] mt-0.5">
              {playing ? "Playing gently" : "Tap to play music"}
            </p>
          </div>

          <button
            type="button"
            onClick={toggleMute}
            aria-label={muted ? "Unmute music" : "Mute music"}
            className="text-[#63364B] hover:text-[#A34F72] cursor-pointer"
          >
            {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </button>

          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={volume}
            onChange={(e) => handleVolume(Number(e.target.value))}
            aria-label="Music volume"
            className="w-16 accent-[#A34F72] cursor-pointer"
          />
        </div>
      )}

      {audio.voiceMessageUrl && (
        <div className="mx-auto max-w-md rounded-3xl border border-[#F0D7E1] bg-white/95 p-4 shadow-lovique">
          <div className="flex items-center gap-2 text-xs font-medium text-[#63364B] mb-2">
            <Mic className="h-3.5 w-3.5 text-[#A34F72]" />
            {audio.voiceMessageTitle || "A Voice Message Recorded For You"}
          </div>
          <audio controls src={audio.voiceMessageUrl} className="w-full h-9" />
        </div>
      )}
    </div>
  );
}
