const SECOND = 1000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

export interface Elapsed {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export function elapsed(since: Date, now: Date): Elapsed {
  const ms = Math.max(0, now.getTime() - since.getTime());
  return {
    days: Math.floor(ms / DAY),
    hours: Math.floor((ms % DAY) / HOUR),
    minutes: Math.floor((ms % HOUR) / MINUTE),
    seconds: Math.floor((ms % MINUTE) / SECOND),
  };
}

/** Whole days until the next anniversary of `since` (0 on the day itself). */
export function daysToAnniversary(since: Date, now: Date): number {
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  let next = new Date(now.getFullYear(), since.getMonth(), since.getDate());
  if (next < today) next = new Date(now.getFullYear() + 1, since.getMonth(), since.getDate());
  return Math.round((next.getTime() - today.getTime()) / DAY);
}

export const pad2 = (n: number) => String(n).padStart(2, "0");
