// An original 8-bar loop. Lead in eighths, bass in quarters, "-" is a rest.

export const TEMPO = 118;

export const LEAD = `
  E5 G5 C6 G5 E5 G5 A5 G5   F5 A5 C6 A5 G5 E5 D5 -
  E5 G5 C6 G5 E5 G5 A5 B5   C6 B5 A5 G5 A5 -  G5 -
  A5 C6 E6 C6 A5 C6 D6 C6   B5 G5 D6 B5 G5 B5 C6 B5
  A5 F5 C6 A5 G5 E5 C6 E5   D5 E5 F5 D5 C5 -  -  -`;

export const BASS = `
  C3 G3 C3 G3   F3 C4 G3 B2   C3 G3 C3 G3   F3 G3 C3 -
  A2 E3 A2 E3   G2 D3 G2 D3   F2 C3 G2 D3   G2 B2 C3 -`;

const NAMES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];

/** "A4" -> 440. Returns null for rests. */
export function frequency(note: string): number | null {
  const match = /^([A-G]#?)(\d)$/.exec(note);
  if (!match) return null;
  const semitone = NAMES.indexOf(match[1]) + (Number(match[2]) + 1) * 12;
  return 440 * Math.pow(2, (semitone - 69) / 12);
}

export const parse = (score: string) => score.trim().split(/\s+/);
