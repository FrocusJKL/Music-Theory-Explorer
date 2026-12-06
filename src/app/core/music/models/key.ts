import { NoteName, NoteLetter } from './note-name';
import { PitchClass } from './pitch-class';

export type KeyMode = 'major' | 'minor';

export interface KeySignature {
  readonly accidental: 'sharp' | 'flat' | 'natural';
  readonly count: number;
  readonly notes: readonly NoteName[];
}

export interface MusicalKey {
  readonly id: string;
  readonly tonic: NoteName;
  readonly tonicPitchClass: PitchClass;
  readonly mode: KeyMode;
  readonly circleIndex: number | null;
  readonly signature: KeySignature;
}

export const LETTER_PITCH_CLASSES: Readonly<Record<NoteLetter, PitchClass>> = {
  C: 0,
  D: 2,
  E: 4,
  F: 5,
  G: 7,
  A: 9,
  B: 11,
};
