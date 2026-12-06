export const NOTE_LETTERS = ['C', 'D', 'E', 'F', 'G', 'A', 'B'] as const;

export type NoteLetter = (typeof NOTE_LETTERS)[number];

export type Accidental = -2 | -1 | 0 | 1 | 2;

/**
 * A spelled note. `letter` and `accidental` are the source of truth for display;
 * pitch-class calculations are added by the music theory layer.
 */
export interface NoteName {
  readonly letter: NoteLetter;
  readonly accidental: Accidental;
}

export function noteName(letter: NoteLetter, accidental: Accidental = 0): NoteName {
  return { letter, accidental };
}

export function naturalNote(letter: NoteLetter): NoteName {
  return noteName(letter);
}
