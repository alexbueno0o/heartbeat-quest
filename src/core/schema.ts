// The shape of a story. `src/story.ts` fills it in; the engine only reads it.

export type Lang = "es" | "en";
export type Text = Record<Lang, string>;
export type Lines = Record<Lang, string[]>;

/** A built-in pixel sprite name (see gfx/sprites.ts) or an image path inside /public. */
export type Art = string;

export interface Character {
  name: string;
  sprite: Art;
}

export interface Item {
  id: string;
  name: Text;
  sprite: Art;
  energy: number;
}

export interface Move {
  name: Text;
  damage: number;
}

export interface Story {
  title: string;
  /** Asked on the first screen. Leave it out to skip the lock. Not a security feature, just a wink. */
  password?: string;
  /** Background song (mp3 in /public). Leave it out to use the built-in chiptune. */
  music?: Art;
  subtitle: Text;
  hero: Character;
  partner: Character & {
    /** From most tired to most awake. One face per equal slice of the energy bar. */
    tired: Art[];
    portrait: Art;
    evolved: Art;
    evolvedName: Text;
  };
  together: { since: string; label: Text };
  songs: string[];
  /** The hero talking with a speech bubble, right after the password. */
  intro: { sprite: Art; lines: Lines };
  /** Said before the battle starts and when the evolution begins. */
  lines: { battle: Text; evolving: Text };
  compliments: Lines;
  plan: { hint: Text; placeholder: Text };
  battle: {
    rival: { name: Text; sprite: Art; level: number };
    moves: Move[];
    items: Item[];
    cheer: number;
    rest: number;
  };
}

export const defineStory = (story: Story) => story;
