import { CIRCLE_MAJOR_KEYS } from '../constants/keys';
import { buildDiatonicChords } from './chord-theory';
import { clockwiseKey, counterClockwiseKey } from './circle-theory';
import { createMajorKey } from './key-theory';
import { resolveRelation, resolveRelations } from './relation-theory';
import { buildMajorScale, relativeMinorKey } from './scale-theory';
import { notePitchClass } from './note-theory';

function noteText(note: { letter: string; accidental: number }): string {
  const accidental = note.accidental === 1 ? '♯' : note.accidental === -1 ? '♭' : '';
  return `${note.letter}${accidental}`;
}

function scaleText(keyIndex: number): string[] {
  return buildMajorScale(CIRCLE_MAJOR_KEYS[keyIndex]).notes.map(noteText);
}

describe('circle of fifths domain', () => {
  it('contains the canonical twelve major keys in clockwise order', () => {
    expect(CIRCLE_MAJOR_KEYS.map((key) => noteText(key.tonic))).toEqual([
      'C',
      'G',
      'D',
      'A',
      'E',
      'B',
      'F♯',
      'D♭',
      'A♭',
      'E♭',
      'B♭',
      'F',
    ]);
  });

  it('moves clockwise by fifth and counter-clockwise by fourth', () => {
    const c = CIRCLE_MAJOR_KEYS[0];

    expect(noteText(clockwiseKey(c).tonic)).toBe('G');
    expect(noteText(counterClockwiseKey(c).tonic)).toBe('F');
  });
});

describe('major scales', () => {
  it('builds the C major scale with natural spelling', () => {
    expect(scaleText(0)).toEqual(['C', 'D', 'E', 'F', 'G', 'A', 'B']);
  });

  it('builds E major with four sharps', () => {
    expect(scaleText(4)).toEqual(['E', 'F♯', 'G♯', 'A', 'B', 'C♯', 'D♯']);
    expect(CIRCLE_MAJOR_KEYS[4].signature.count).toBe(4);
    expect(CIRCLE_MAJOR_KEYS[4].signature.notes.map(noteText)).toEqual(['F♯', 'C♯', 'G♯', 'D♯']);
  });

  it('keeps theoretical spelling in F sharp major', () => {
    expect(scaleText(6)).toEqual(['F♯', 'G♯', 'A♯', 'B', 'C♯', 'D♯', 'E♯']);
  });

  it('keeps flat spelling in D flat major', () => {
    expect(scaleText(7)).toEqual(['D♭', 'E♭', 'F', 'G♭', 'A♭', 'B♭', 'C']);
  });

  it('builds every canonical circle scale with seven distinct letter names', () => {
    for (const key of CIRCLE_MAJOR_KEYS) {
      const scale = buildMajorScale(key);
      const letters = scale.notes.map((note) => note.letter);

      expect(scale.notes).toHaveLength(7);
      expect(new Set(letters).size).toBe(7);
      expect(scale.pitchClasses).toHaveLength(7);
    }
  });
});

describe('key relationships', () => {
  it('resolves E major relationships', () => {
    const key = CIRCLE_MAJOR_KEYS[4];
    const relations = resolveRelations(key);

    expect(noteText(relations[0].target.tonic)).toBe('B');
    expect(noteText(relations[1].target.tonic)).toBe('A');
    expect(noteText(relations[2].target.tonic)).toBe('C♯');
    expect(relations[2].target.mode).toBe('minor');
  });

  it('spells the enharmonic seam by degree', () => {
    const sharpDominant = resolveRelation(CIRCLE_MAJOR_KEYS[6], 'dominant');
    const flatSubdominant = resolveRelation(CIRCLE_MAJOR_KEYS[7], 'subdominant');

    expect(noteText(sharpDominant.target.tonic)).toBe('C♯');
    expect(noteText(flatSubdominant.target.tonic)).toBe('G♭');
  });

  it('derives the relative minor from scale degree six', () => {
    const relative = relativeMinorKey(buildMajorScale(CIRCLE_MAJOR_KEYS[0]));

    expect(noteText(relative.tonic)).toBe('A');
    expect(relative.signature.count).toBe(0);
  });
});

describe('diatonic chords', () => {
  it('builds the seven C major triads', () => {
    const chords = buildDiatonicChords(buildMajorScale(CIRCLE_MAJOR_KEYS[0]));

    expect(chords.map((chord) => chord.numeral)).toEqual([
      'I',
      'ii',
      'iii',
      'IV',
      'V',
      'vi',
      'vii°',
    ]);
    expect(chords.map((chord) => chord.quality)).toEqual([
      'major',
      'minor',
      'minor',
      'major',
      'major',
      'minor',
      'diminished',
    ]);
    expect(chords[0].notes.map(noteText)).toEqual(['C', 'E', 'G']);
    expect(chords[6].notes.map(noteText)).toEqual(['B', 'D', 'F']);
  });
});

describe('pitch classes', () => {
  it('maps enharmonic spellings to the same pitch class', () => {
    expect(notePitchClass({ letter: 'F', accidental: 1 })).toBe(6);
    expect(notePitchClass({ letter: 'G', accidental: -1 })).toBe(6);
  });

  it('creates a canonical major key from a tonic spelling', () => {
    const key = createMajorKey({ letter: 'E', accidental: 0 });

    expect(key.id).toBe('E0-major');
    expect(key.circleIndex).toBe(4);
  });
});
