import { naturalNote, NoteName } from '../models/note-name';
import { KeySignature } from '../models/key';

const SHARP_ORDER: readonly NoteName[] = [
  { letter: 'F', accidental: 1 },
  { letter: 'C', accidental: 1 },
  { letter: 'G', accidental: 1 },
  { letter: 'D', accidental: 1 },
  { letter: 'A', accidental: 1 },
  { letter: 'E', accidental: 1 },
  { letter: 'B', accidental: 1 },
  { letter: 'F', accidental: 2 },
];

const FLAT_ORDER: readonly NoteName[] = [
  { letter: 'B', accidental: -1 },
  { letter: 'E', accidental: -1 },
  { letter: 'A', accidental: -1 },
  { letter: 'D', accidental: -1 },
  { letter: 'G', accidental: -1 },
  { letter: 'C', accidental: -1 },
  { letter: 'F', accidental: -1 },
];

export function majorKeySignature(
  accidental: 'sharp' | 'flat' | 'natural',
  count: number,
): KeySignature {
  if (accidental === 'natural' || count === 0) {
    return {
      accidental: 'natural',
      count: 0,
      notes: [],
    };
  }

  const order = accidental === 'sharp' ? SHARP_ORDER : FLAT_ORDER;

  return {
    accidental,
    count,
    notes: order.slice(0, count),
  };
}

export const C_SIGNATURE = majorKeySignature('natural', 0);

export const CIRCLE_KEY_SIGNATURES: readonly KeySignature[] = [
  C_SIGNATURE,
  majorKeySignature('sharp', 1),
  majorKeySignature('sharp', 2),
  majorKeySignature('sharp', 3),
  majorKeySignature('sharp', 4),
  majorKeySignature('sharp', 5),
  majorKeySignature('sharp', 6),
  majorKeySignature('flat', 5),
  majorKeySignature('flat', 4),
  majorKeySignature('flat', 3),
  majorKeySignature('flat', 2),
  majorKeySignature('flat', 1),
];

export const EMPTY_NOTE = naturalNote('C');
