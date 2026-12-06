import { KeyRelation, KeyRelationType } from '../models/relation';
import { MusicalKey } from '../models/key';
import { normalizePitchClass } from '../models/pitch-class';
import { dominantKey, subdominantKey } from './key-theory';
import { buildMajorScale, relativeMinorKey } from './scale-theory';

export function resolveRelation(source: MusicalKey, type: KeyRelationType): KeyRelation {
  const target =
    type === 'dominant'
      ? dominantKey(source)
      : type === 'subdominant'
        ? subdominantKey(source)
        : relativeMinorKey(buildMajorScale(source));

  const semitones =
    type === 'dominant'
      ? 7
      : type === 'subdominant'
        ? 5
        : normalizePitchClass(buildMajorScale(source).pitchClasses[5] - source.tonicPitchClass);

  return {
    type,
    source,
    target,
    semitones,
  };
}

export function resolveRelations(source: MusicalKey): readonly KeyRelation[] {
  return [
    resolveRelation(source, 'dominant'),
    resolveRelation(source, 'subdominant'),
    resolveRelation(source, 'relative-minor'),
  ];
}
