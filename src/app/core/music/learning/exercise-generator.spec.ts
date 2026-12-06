import { CIRCLE_MAJOR_KEYS } from '../constants/keys';
import { dominantKey } from '../theory/key-theory';
import { buildMajorScale, relativeMinorKey } from '../theory/scale-theory';
import { EXERCISE_TYPES, generateExercise, RandomFn } from './exercise-generator';

function seededRandom(seed: number): RandomFn {
  let value = seed;

  return () => {
    value = (value * 9301 + 49297) % 233280;
    return value / 233280;
  };
}

describe('exercise generator', () => {
  it.each(EXERCISE_TYPES)('builds four unique options for every %s round', (type) => {
    for (let seed = 1; seed <= 25; seed += 1) {
      const exercise = generateExercise(type, seededRandom(seed));
      const optionIds = exercise.options.map((option) => option.id);
      const keyIds = exercise.options
        .filter((option) => option.kind !== 'count')
        .map((option) => option.key.id);

      expect(exercise.type).toBe(type);
      expect(exercise.options).toHaveLength(4);
      expect(new Set(optionIds).size).toBe(4);
      expect(new Set(keyIds).size).toBe(keyIds.length);
      expect(exercise.options.filter((option) => option.correct)).toHaveLength(1);
      expect(CIRCLE_MAJOR_KEYS.some((key) => key.id === exercise.subject.id)).toBe(true);
    }
  });

  it('uses the subject key itself as the find-key answer', () => {
    for (let seed = 1; seed <= 20; seed += 1) {
      const exercise = generateExercise('find-key', seededRandom(seed));
      const correct = exercise.options.find((option) => option.correct);

      expect(correct?.kind).toBe('major');
      if (correct?.kind === 'major') {
        expect(correct.key.id).toBe(exercise.subject.id);
      }
    }
  });

  it('uses the relative minor as the relative-minor answer', () => {
    for (let seed = 1; seed <= 20; seed += 1) {
      const exercise = generateExercise('relative-minor', seededRandom(seed));
      const expected = relativeMinorKey(buildMajorScale(exercise.subject));
      const correct = exercise.options.find((option) => option.correct);

      expect(correct?.kind).toBe('minor');
      if (correct?.kind === 'minor') {
        expect(correct.key.id).toBe(expected.id);
        expect(correct.key.signature.count).toBe(exercise.subject.signature.count);
      }
    }
  });

  it('uses the dominant key as the dominant answer', () => {
    for (let seed = 1; seed <= 20; seed += 1) {
      const exercise = generateExercise('dominant', seededRandom(seed));
      const expected = dominantKey(exercise.subject);
      const correct = exercise.options.find((option) => option.correct);

      expect(correct?.kind).toBe('major');
      if (correct?.kind === 'major') {
        expect(correct.key.tonicPitchClass).toBe(expected.tonicPitchClass);
        expect(correct.key.tonic).toEqual(expected.tonic);
      }
    }
  });

  it('uses the subject signature count as the accidentals answer', () => {
    for (let seed = 1; seed <= 20; seed += 1) {
      const exercise = generateExercise('accidentals', seededRandom(seed));
      const correct = exercise.options.find((option) => option.correct);

      expect(correct?.kind).toBe('count');
      if (correct?.kind === 'count') {
        expect(correct.count).toBe(exercise.subject.signature.count);
      }
    }
  });
});
