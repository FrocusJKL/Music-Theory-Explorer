import { MusicalKey } from '../models/key';
import { NoteLetter, NoteName } from '../models/note-name';
import { Scale, MAJOR_SCALE_FORMULA, MAJOR_SCALE_INTERVALS } from '../models/scale';
import { createMinorKey } from './key-theory';
import { notePitchClass, nextLetter, spellNoteForPitchClass } from './note-theory';

function scaleNoteLetters(tonic: NoteLetter): readonly NoteLetter[] {
  return Array.from({ length: 7 }, (_, index) => nextLetter(tonic, index));
}

export function buildMajorScale(key: MusicalKey): Scale {
  if (key.mode !== 'major') {
    throw new Error('The major scale builder requires a major key.');
  }

  const notes = scaleNoteLetters(key.tonic.letter).map((letter, degree) => {
    const targetPitchClass = (key.tonicPitchClass + MAJOR_SCALE_INTERVALS[degree]) % 12;
    return spellNoteForPitchClass(letter, targetPitchClass);
  });

  return {
    key,
    notes,
    pitchClasses: notes.map(notePitchClass),
    intervals: MAJOR_SCALE_INTERVALS,
    formula: MAJOR_SCALE_FORMULA,
  };
}

export function relativeMinorKey(scale: Scale): MusicalKey {
  const tonic = scale.notes[5];
  return createMinorKey(tonic, scale.key.signature);
}

export function noteDegree(scale: Scale, note: NoteName): number | null {
  const index = scale.notes.findIndex(
    (scaleNote) => scaleNote.letter === note.letter && scaleNote.accidental === note.accidental,
  );

  return index === -1 ? null : index + 1;
}
