import { CIRCLE_MAJOR_KEYS, CIRCLE_MAJOR_KEYS_BY_PITCH_CLASS } from '../constants/keys';
import { majorKeySignature } from '../constants/key-signatures';
import { KeySignature, MusicalKey } from '../models/key';
import { NoteName } from '../models/note-name';
import { normalizePitchClass } from '../models/pitch-class';
import { nextLetter, notePitchClass, spellNoteForPitchClass } from './note-theory';

const EXTENDED_MAJOR_KEY_SIGNATURES: Readonly<Record<string, KeySignature>> = {
  'C♯': majorKeySignature('sharp', 7),
  'G♯': majorKeySignature('sharp', 8),
  'G♭': majorKeySignature('flat', 6),
};

function noteId(note: NoteName): string {
  return `${note.letter}${note.accidental}`;
}

function noteLabel(note: NoteName): string {
  return `${note.letter}${note.accidental === 1 ? '♯' : note.accidental === -1 ? '♭' : ''}`;
}

function signatureFor(note: NoteName): KeySignature {
  const circleKey = CIRCLE_MAJOR_KEYS.find(
    (key) => key.tonic.letter === note.letter && key.tonic.accidental === note.accidental,
  );

  if (circleKey) {
    return circleKey.signature;
  }

  const extended = EXTENDED_MAJOR_KEY_SIGNATURES[noteLabel(note)];
  if (extended) {
    return extended;
  }

  throw new Error(`No major key signature is defined for ${noteLabel(note)}.`);
}

export function createMajorKey(tonic: NoteName): MusicalKey {
  const tonicPitchClass = notePitchClass(tonic);
  const circleKey = CIRCLE_MAJOR_KEYS_BY_PITCH_CLASS[tonicPitchClass];
  const isCanonicalSpelling =
    circleKey?.tonic.letter === tonic.letter && circleKey.tonic.accidental === tonic.accidental;

  return {
    id: `${noteId(tonic)}-major`,
    tonic,
    tonicPitchClass,
    mode: 'major',
    circleIndex: isCanonicalSpelling ? circleKey.circleIndex : null,
    signature: signatureFor(tonic),
  };
}

export function createMinorKey(tonic: NoteName, signature: KeySignature): MusicalKey {
  return {
    id: `${noteId(tonic)}-minor`,
    tonic,
    tonicPitchClass: notePitchClass(tonic),
    mode: 'minor',
    circleIndex: null,
    signature,
  };
}

export function dominantKey(key: MusicalKey): MusicalKey {
  const tonic = spellNoteForPitchClass(
    nextLetter(key.tonic.letter, 4),
    normalizePitchClass(key.tonicPitchClass + 7),
  );
  return createMajorKey(tonic);
}

export function subdominantKey(key: MusicalKey): MusicalKey {
  const tonic = spellNoteForPitchClass(
    nextLetter(key.tonic.letter, 3),
    normalizePitchClass(key.tonicPitchClass + 5),
  );
  return createMajorKey(tonic);
}
