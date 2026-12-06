import { TestBed } from '@angular/core/testing';

import { LearningStore } from './learning.store';

function correctOptionId(store: LearningStore): string {
  return store.exercise().options.find((option) => option.correct)?.id ?? '';
}

function wrongOptionId(store: LearningStore): string {
  return store.exercise().options.find((option) => !option.correct)?.id ?? '';
}

describe('LearningStore', () => {
  beforeEach(() => {
    globalThis.localStorage?.clear();
    TestBed.configureTestingModule({ providers: [LearningStore] });
  });

  afterEach(() => {
    globalThis.localStorage?.clear();
  });

  it('starts in an unanswered first round', () => {
    const store = TestBed.inject(LearningStore);

    expect(store.round()).toBe(1);
    expect(store.exercise().type).toBe('find-key');
    expect(store.isSolved()).toBe(false);
    expect(store.attemptedOptionIds()).toEqual([]);
    expect(store.points()).toBe(0);
    expect(store.streak()).toBe(0);
    expect(store.accuracy()).toBe(0);
  });

  it('awards full points and a streak on a first-try answer', () => {
    const store = TestBed.inject(LearningStore);
    store.answer(correctOptionId(store));

    expect(store.isSolved()).toBe(true);
    expect(store.points()).toBe(10);
    expect(store.streak()).toBe(1);
    expect(store.bestStreak()).toBe(1);
    expect(store.accuracy()).toBe(100);
  });

  it('allows a retry, resets the streak and awards partial points', () => {
    const store = TestBed.inject(LearningStore);

    store.answer(wrongOptionId(store));
    expect(store.isSolved()).toBe(false);
    expect(store.hasWrongAttempt()).toBe(true);
    expect(store.streak()).toBe(0);

    store.answer(correctOptionId(store));
    expect(store.isSolved()).toBe(true);
    expect(store.points()).toBe(5);
    expect(store.streak()).toBe(0);
    expect(store.accuracy()).toBe(0);
  });

  it('ignores repeated attempts on the same option', () => {
    const store = TestBed.inject(LearningStore);
    const wrong = wrongOptionId(store);

    store.answer(wrong);
    store.answer(wrong);

    expect(store.attemptedOptionIds()).toEqual([wrong]);
  });

  it('moves to the next round with a fresh exercise', () => {
    const store = TestBed.inject(LearningStore);
    store.answer(correctOptionId(store));
    store.next();

    expect(store.round()).toBe(2);
    expect(store.exercise().type).toBe('relative-minor');
    expect(store.isSolved()).toBe(false);
    expect(store.selectedOptionId()).toBeNull();
    expect(store.attemptedOptionIds()).toEqual([]);
    expect(store.points()).toBe(10);
  });

  it('restarts the session while keeping the best streak', () => {
    const store = TestBed.inject(LearningStore);
    store.answer(correctOptionId(store));
    store.next();
    store.restart();

    expect(store.round()).toBe(1);
    expect(store.exercise().type).toBe('find-key');
    expect(store.points()).toBe(0);
    expect(store.streak()).toBe(0);
    expect(store.solvedCount()).toBe(0);
    expect(store.bestStreak()).toBe(1);
  });
});
