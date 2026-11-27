// Deterministic picks: the "song of the day" is the same all day long, on any device.

export function daySeed(date: Date): number {
  return date.getFullYear() * 10000 + (date.getMonth() + 1) * 100 + date.getDate();
}

/** mulberry32: tiny, fast and good enough for picking songs. */
export function seeded(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const dailyIndex = (length: number, date: Date) => Math.floor(seeded(daySeed(date))() * length);

export const wrapIndex = (i: number, length: number) => ((i % length) + length) % length;
