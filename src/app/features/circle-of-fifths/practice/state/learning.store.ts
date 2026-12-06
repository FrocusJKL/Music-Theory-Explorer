import { computed, inject, Injectable, signal } from '@angular/core';

import { LEARNING_STORAGE_KEY } from '../../../../core/constants/storage';
import {
  ExerciseType,
  EXERCISE_TYPES,
  generateExercise,
  LearningExercise,
} from '../../../../core/music/learning/exercise-generator';
import { StorageService } from '../../../../core/services/storage.service';

const POINTS_FIRST_TRY = 10;
const POINTS_AFTER_RETRY = 5;

interface LearningProgress {
  readonly bestStreak?: unknown;
}

@Injectable()
export class LearningStore {
  private readonly storage = inject(StorageService);

  private readonly exerciseState = signal<LearningExercise>(generateExercise(EXERCISE_TYPES[0]));
  private readonly roundState = signal(1);
  private readonly selectedOptionIdState = signal<string | null>(null);
  private readonly attemptedOptionIdsState = signal<readonly string[]>([]);
  private readonly solvedState = signal(false);
  private readonly pointsState = signal(0);
  private readonly streakState = signal(0);
  private readonly bestStreakState = signal(this.readBestStreak());
  private readonly solvedCountState = signal(0);
  private readonly firstTryCorrectState = signal(0);

  readonly exercise = this.exerciseState.asReadonly();
  readonly round = this.roundState.asReadonly();
  readonly selectedOptionId = this.selectedOptionIdState.asReadonly();
  readonly attemptedOptionIds = this.attemptedOptionIdsState.asReadonly();
  readonly isSolved = this.solvedState.asReadonly();
  readonly points = this.pointsState.asReadonly();
  readonly streak = this.streakState.asReadonly();
  readonly bestStreak = this.bestStreakState.asReadonly();

  readonly hasWrongAttempt = computed(() => {
    const attempted = this.attemptedOptionIdsState();
    return this.exerciseState().options.some(
      (option) => !option.correct && attempted.includes(option.id),
    );
  });

  readonly accuracy = computed(() => {
    const solved = this.solvedCountState();
    return solved === 0 ? 0 : Math.round((this.firstTryCorrectState() / solved) * 100);
  });

  readonly solvedCount = this.solvedCountState.asReadonly();

  answer(optionId: string): void {
    if (this.solvedState() || this.attemptedOptionIdsState().includes(optionId)) {
      return;
    }

    const option = this.exerciseState().options.find((candidate) => candidate.id === optionId);
    if (!option) {
      return;
    }

    this.selectedOptionIdState.set(optionId);
    this.attemptedOptionIdsState.update((ids) => [...ids, optionId]);

    if (!option.correct) {
      this.streakState.set(0);
      return;
    }

    const firstTry = this.attemptedOptionIdsState().length === 1;

    this.solvedState.set(true);
    this.solvedCountState.update((count) => count + 1);

    if (firstTry) {
      this.pointsState.update((points) => points + POINTS_FIRST_TRY);
      this.firstTryCorrectState.update((count) => count + 1);
      this.registerStreak();
      return;
    }

    this.pointsState.update((points) => points + POINTS_AFTER_RETRY);
  }

  next(): void {
    const round = this.roundState() + 1;
    const type = EXERCISE_TYPES[(round - 1) % EXERCISE_TYPES.length] as ExerciseType;

    this.roundState.set(round);
    this.exerciseState.set(generateExercise(type));
    this.resetRound();
  }

  restart(): void {
    this.roundState.set(1);
    this.exerciseState.set(generateExercise(EXERCISE_TYPES[0]));
    this.pointsState.set(0);
    this.streakState.set(0);
    this.solvedCountState.set(0);
    this.firstTryCorrectState.set(0);
    this.resetRound();
  }

  private registerStreak(): void {
    const streak = this.streakState() + 1;
    this.streakState.set(streak);

    if (streak > this.bestStreakState()) {
      this.bestStreakState.set(streak);
      this.storage.setItem(LEARNING_STORAGE_KEY, JSON.stringify({ bestStreak: streak }));
    }
  }

  private resetRound(): void {
    this.selectedOptionIdState.set(null);
    this.attemptedOptionIdsState.set([]);
    this.solvedState.set(false);
  }

  private readBestStreak(): number {
    const raw = this.storage.getItem(LEARNING_STORAGE_KEY);
    if (!raw) {
      return 0;
    }

    try {
      const progress = JSON.parse(raw) as LearningProgress;
      return typeof progress.bestStreak === 'number' && progress.bestStreak >= 0
        ? Math.floor(progress.bestStreak)
        : 0;
    } catch {
      return 0;
    }
  }
}
