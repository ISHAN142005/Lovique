import type { AmbientTrackId } from "@/types/gift";

export interface AmbientTrackInfo {
  id: Exclude<AmbientTrackId, "none" | "uploaded">;
  name: string;
  mood: string;
  tempoMs: number;
  notes: number[]; // Hz
  wave: OscillatorType;
}

export const AMBIENT_TRACKS: AmbientTrackInfo[] = [
  {
    id: "music-box-lullaby",
    name: "Music Box Lullaby",
    mood: "Delicate celesta chimes in F major",
    tempoMs: 780,
    notes: [523.25, 659.25, 783.99, 698.46, 659.25, 587.33, 523.25, 440.0],
    wave: "sine",
  },
  {
    id: "rose-garden-piano",
    name: "Rose Garden Reverie",
    mood: "Warm soft chords for slow reading",
    tempoMs: 1100,
    notes: [349.23, 440.0, 523.25, 659.25, 587.33, 440.0, 392.0, 493.88],
    wave: "triangle",
  },
  {
    id: "starlit-chimes",
    name: "Starlit Wind Chimes",
    mood: "Dreamy crystalline harp harmonics",
    tempoMs: 920,
    notes: [587.33, 739.99, 880.0, 783.99, 659.25, 587.33, 493.88, 659.25],
    wave: "sine",
  },
  {
    id: "champagne-waltz",
    name: "Champagne Waltz",
    mood: "Gentle romantic 3/4 Parisian lilt",
    tempoMs: 680,
    notes: [392.0, 493.88, 587.33, 659.25, 587.33, 493.88, 440.0, 523.25, 587.33],
    wave: "triangle",
  },
];

/**
 * Lightweight, dependency-free Web Audio synthesizer for gentle original ambient music.
 * Strictly user-initiated (never autoplays unexpectedly).
 */
export class GentleAmbientPlayer {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private timer: ReturnType<typeof setInterval> | null = null;
  private stepIndex = 0;
  private volume = 0.45;
  private muted = false;

  start(trackId: Exclude<AmbientTrackId, "none" | "uploaded">, initialVolume = 0.45): void {
    this.stop();
    if (typeof window === "undefined") return;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    const track = AMBIENT_TRACKS.find((t) => t.id === trackId) ?? AMBIENT_TRACKS[0];
    this.ctx = new AudioCtx();
    this.masterGain = this.ctx.createGain();
    this.volume = initialVolume;
    this.masterGain.gain.value = this.muted ? 0 : this.volume * 0.22;
    this.masterGain.connect(this.ctx.destination);
    this.stepIndex = 0;

    const playNote = () => {
      if (!this.ctx || !this.masterGain) return;
      const now = this.ctx.currentTime;
      const freq = track.notes[this.stepIndex % track.notes.length];
      this.stepIndex += 1;

      const osc = this.ctx.createOscillator();
      const noteGain = this.ctx.createGain();
      osc.type = track.wave;
      osc.frequency.setValueAtTime(freq, now);

      noteGain.gain.setValueAtTime(0.0001, now);
      noteGain.gain.exponentialRampToValueAtTime(0.55, now + 0.08);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, now + track.tempoMs / 1000 + 0.75);

      osc.connect(noteGain);
      noteGain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + track.tempoMs / 1000 + 0.85);
    };

    playNote();
    this.timer = setInterval(playNote, track.tempoMs);
  }

  setVolume(vol: number): void {
    this.volume = Math.max(0, Math.min(1, vol));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(
        this.muted ? 0 : this.volume * 0.22,
        this.ctx.currentTime,
        0.05
      );
    }
  }

  setMuted(muted: boolean): void {
    this.muted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(
        this.muted ? 0 : this.volume * 0.22,
        this.ctx.currentTime,
        0.05
      );
    }
  }

  stop(): void {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
      this.masterGain = null;
    }
  }
}
