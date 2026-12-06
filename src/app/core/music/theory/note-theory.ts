import { Accidental, NoteLetter, NoteName, NOTE_LETTERS } from '../models/note-name';
import { LETTER_PITCH_CLASSES } from '../models/key';
import { PitchClass, normalizePitchClass } from '../models/pitch-class';

export const LETTER_INDEX: Readonly<Record<NoteLetter, number>> = {
  C: 0,
  D: 1,
  E: 2,
  F: 3,
  G: 4,
  A: 5,
  B: 6,
};

export function nextLetter(letter: NoteLetter, steps = 1): NoteLetter {
  const index = (LETTER_INDEX[letter] + steps) % NOTE_LETTERS.length;
  return NOTE_LETTERS[index];
}

export function notePitchClass(note: NoteName): PitchClass {
  return normalizePitchClass(LETTER_PITCH_CLASSES[note.letter] + note.accidental);
}

export function transposeNote(note: NoteName, semitones: number): NoteName {
  const targetPitchClass = normalizePitchClass(notePitchClass(note) + semitones);
  const targetLetter = nextLetter(note.letter);
  const naturalPitchClass = LETTER_PITCH_CLASSES[targetLetter];
  const rawAccidental = targetPitchClass - naturalPitchClass;
  const accidental = ((rawAccidental + 6) % 12) - 6;

  if (accidental < -2 || accidental > 2) {
    throw new Error(`Cannot spell ${targetPitchClass} from ${targetLetter}.`);
  }

  return {
    letter: targetLetter,
    accidental: accidental as Accidental,
  };
}

export function spellNoteForPitchClass(letter: NoteLetter, pitchClass: PitchClass): NoteName {
  const rawAccidental = normalizePitchClass(pitchClass) - LETTER_PITCH_CLASSES[letter];
  const accidental = ((rawAccidental + 6) % 12) - 6;

  if (accidental < -2 || accidental > 2) {
    throw new Error(`Cannot spell pitch class ${pitchClass} with ${letter}.`);
  }

  return {
    letter,
    accidental: accidental as Accidental,
  };
}
