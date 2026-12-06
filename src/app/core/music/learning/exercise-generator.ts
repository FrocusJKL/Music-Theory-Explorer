import { CIRCLE_MAJOR_KEYS } from '../constants/keys';
import { MusicalKey } from '../models/key';
import { dominantKey } from '../theory/key-theory';
import { buildMajorScale, relativeMinorKey } from '../theory/scale-theory';

export const EXERCISE_TYPES = ['find-key', 'relative-minor', 'accidentals', 'dominant'] as const;

export type ExerciseType = (typeof EXERCISE_TYPES)[number];

export type RandomFn = () => number;

export type ExerciseOption =
  | {
      readonly id: string;
      readonly kind: 'major';
      readonly key: MusicalKey;
      readonly correct: boolean;
    }
  | {
      readonly id: string;
      readonly kind: 'minor';
      readonly key: MusicalKey;
      readonly correct: boolean;
    }
  | {
      readonly id: string;
      readonly kind: 'count';
      readonly count: number;
      readonly correct: boolean;
    };

export interface LearningExercise {
  readonly type: ExerciseType;
  /** The key the question is about or, for `find-key`, the key whose scale is shown. */
  readonly subject: MusicalKey;
  readonly options: readonly ExerciseOption[];
}

function randomIndex(length: number, random: RandomFn): number {
  return Math.min(length - 1, Math.max(0, Math.floor(random() * length)));
}

function pick<T>(items: readonly T[], random: RandomFn): T {
  return items[randomIndex(items.length, random)];
}

function shuffle<T>(items: readonly T[], random: RandomFn): T[] {
  const result = [...items];

  for (let index = result.length - 1; index > 0; index -= 1) {
    const swapIndex = randomIndex(index + 1, random);
    [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
  }

  return result;
}

function keyOptions(
  kind: 'major' | 'minor',
  correctKey: MusicalKey,
  pool: readonly MusicalKey[],
  random: RandomFn,
): ExerciseOption[] {
  const distractors = shuffle(
    pool.filter((key) => key.id !== correctKey.id),
    random,
  ).slice(0, 3);

  const entries = shuffle(
    [{ key: correctKey, correct: true }, ...distractors.map((key) => ({ key, correct: false }))],
    random,
  );

  return entries.map((entry, index) => ({
    id: `${kind}-${index}`,
    kind,
    key: entry.key,
    correct: entry.correct,
  }));
}

function countOptions(correctCount: number, random: RandomFn): ExerciseOption[] {
  const candidates = shuffle(
    [0, 1, 2, 3, 4, 5, 6, 7].filter((count) => count !== correctCount),
    random,
  ).slice(0, 3);

  const entries = shuffle(
    [
      { count: correctCount, correct: true },
      ...candidates.map((count) => ({ count, correct: false })),
    ],
    random,
  );

  return entries.map((entry, index) => ({
    id: `count-${index}`,
    kind: 'count',
    count: entry.count,
    correct: entry.correct,
  }));
}

function relativeMinorPool(): readonly MusicalKey[] {
  return CIRCLE_MAJOR_KEYS.map((key) => relativeMinorKey(buildMajorScale(key)));
}

function dominantPool(): readonly MusicalKey[] {
  return CIRCLE_MAJOR_KEYS.map((key) => dominantKey(key));
}

/**
 * Builds a deterministic-exercisable quiz round from the pure music domain.
 * Passing a custom random function keeps generation reproducible in tests.
 */
export function generateExercise(
  type: ExerciseType,
  random: RandomFn = Math.random,
): LearningExercise {
  const subject = pick(CIRCLE_MAJOR_KEYS, random);

  switch (type) {
    case 'find-key':
      return {
        type,
        subject,
        options: keyOptions('major', subject, CIRCLE_MAJOR_KEYS, random),
      };

    case 'relative-minor': {
      const correct = relativeMinorKey(buildMajorScale(subject));
      return {
        type,
        subject,
        options: keyOptions('minor', correct, relativeMinorPool(), random),
      };
    }

    case 'dominant':
      return {
        type,
        subject,
        options: keyOptions('major', dominantKey(subject), dominantPool(), random),
      };

    case 'accidentals':
      return {
        type,
        subject,
        options: countOptions(subject.signature.count, random),
      };
  }
}
