// Chiptune engine on the Web Audio API: square lead, triangle bass and a few
// sound effects. A story can bring its own song instead (see story.music).

import { BASS, LEAD, TEMPO, frequency, parse } from "./music";
import { settings } from "./settings";

type Wave = OscillatorType;
let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let loop: number | undefined;

function context() {
  if (!ctx) {
    ctx = new AudioContext();
    master = ctx.createGain();
    master.connect(ctx.destination);
    applyMute();
    settings.subscribe(applyMute);
  }
  return ctx;
}

function applyMute() {
  if (master && ctx) master.gain.setTargetAtTime(settings.get().muted ? 0 : 0.5, ctx.currentTime, 0.05);
}

function tone(freq: number, at: number, length: number, wave: Wave, volume: number, slideTo?: number) {
  const ac = context();
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = wave;
  osc.frequency.setValueAtTime(freq, at);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, at + length);
  gain.gain.setValueAtTime(volume, at);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
  osc.connect(gain).connect(master!);
  osc.start(at);
  osc.stop(at + length + 0.02);
}

const SFX = {
  tick: [[1400, 0, 0.02, "square", 0.03]],
  blip: [[660, 0, 0.07, "square", 0.08, 990]],
  good: [
    [660, 0, 0.08, "square", 0.08],
    [990, 0.08, 0.14, "square", 0.08],
  ],
  bad: [[300, 0, 0.25, "sawtooth", 0.08, 90]],
  evolve: [523, 659, 784, 1047, 1319, 1568].map((f, i) => [f, i * 0.09, 0.2, "square", 0.07]),
} satisfies Record<string, [number, number, number, Wave, number, number?][]>;

export type Sfx = keyof typeof SFX;

export function play(name: Sfx) {
  const now = context().currentTime;
  for (const [f, offset, len, wave, vol, slide] of SFX[name]) tone(f, now + offset, len, wave, vol, slide);
}

let song: HTMLAudioElement | null = null;

/** Plays the story's song if there is one, otherwise the built-in chiptune. */
export function startMusic(track?: string) {
  const ac = context();
  void ac.resume();
  if (track) return playSong(track);
  if (loop !== undefined) return;
  const lead = parse(LEAD);
  const bass = parse(BASS);
  const eighth = 60 / TEMPO / 2;
  let step = 0;
  let next = ac.currentTime + 0.1;
  // Schedule a little ahead of time so the music never stutters.
  loop = window.setInterval(() => {
    while (next < ac.currentTime + 0.25) {
      const l = frequency(lead[step % lead.length]);
      if (l) tone(l, next, eighth * 0.9, "square", 0.035);
      const b = step % 2 === 0 ? frequency(bass[(step / 2) % bass.length]) : null;
      if (b) tone(b, next, eighth * 1.8, "triangle", 0.09);
      next += eighth;
      step++;
    }
  }, 60);
}

function playSong(track: string) {
  if (song) return;
  song = new Audio(track);
  song.loop = true;
  song.volume = 0.18; // soft, under the sound effects
  song.muted = settings.get().muted;
  settings.subscribe((s) => song && (song.muted = s.muted));
  void song.play().catch(() => (song = null)); // blocked autoplay: try again on the next tap
}
