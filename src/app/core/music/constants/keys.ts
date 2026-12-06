import { majorKeySignature } from './key-signatures';
import { MusicalKey } from '../models/key';
import { noteName } from '../models/note-name';

export const CIRCLE_MAJOR_KEYS: readonly MusicalKey[] = [
  {
    id: 'c-major',
    tonic: noteName('C'),
    tonicPitchClass: 0,
    mode: 'major',
    circleIndex: 0,
    signature: majorKeySignature('natural', 0),
  },
  {
    id: 'g-major',
    tonic: noteName('G'),
    tonicPitchClass: 7,
    mode: 'major',
    circleIndex: 1,
    signature: majorKeySignature('sharp', 1),
  },
  {
    id: 'd-major',
    tonic: noteName('D'),
    tonicPitchClass: 2,
    mode: 'major',
    circleIndex: 2,
    signature: majorKeySignature('sharp', 2),
  },
  {
    id: 'a-major',
    tonic: noteName('A'),
    tonicPitchClass: 9,
    mode: 'major',
    circleIndex: 3,
    signature: majorKeySignature('sharp', 3),
  },
  {
    id: 'e-major',
    tonic: noteName('E'),
    tonicPitchClass: 4,
    mode: 'major',
    circleIndex: 4,
    signature: majorKeySignature('sharp', 4),
  },
  {
    id: 'b-major',
    tonic: noteName('B'),
    tonicPitchClass: 11,
    mode: 'major',
    circleIndex: 5,
    signature: majorKeySignature('sharp', 5),
  },
  {
    id: 'f-sharp-major',
    tonic: noteName('F', 1),
    tonicPitchClass: 6,
    mode: 'major',
    circleIndex: 6,
    signature: majorKeySignature('sharp', 6),
  },
  {
    id: 'd-flat-major',
    tonic: noteName('D', -1),
    tonicPitchClass: 1,
    mode: 'major',
    circleIndex: 7,
    signature: majorKeySignature('flat', 5),
  },
  {
    id: 'a-flat-major',
    tonic: noteName('A', -1),
    tonicPitchClass: 8,
    mode: 'major',
    circleIndex: 8,
    signature: majorKeySignature('flat', 4),
  },
  {
    id: 'e-flat-major',
    tonic: noteName('E', -1),
    tonicPitchClass: 3,
    mode: 'major',
    circleIndex: 9,
    signature: majorKeySignature('flat', 3),
  },
  {
    id: 'b-flat-major',
    tonic: noteName('B', -1),
    tonicPitchClass: 10,
    mode: 'major',
    circleIndex: 10,
    signature: majorKeySignature('flat', 2),
  },
  {
    id: 'f-major',
    tonic: noteName('F'),
    tonicPitchClass: 5,
    mode: 'major',
    circleIndex: 11,
    signature: majorKeySignature('flat', 1),
  },
];

export const CIRCLE_MAJOR_KEYS_BY_PITCH_CLASS: Readonly<Record<number, MusicalKey>> =
  Object.fromEntries(CIRCLE_MAJOR_KEYS.map((key) => [key.tonicPitchClass, key]));
