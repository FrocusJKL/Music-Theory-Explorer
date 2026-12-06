import { computed, Injectable, signal } from '@angular/core';

import { CIRCLE_MAJOR_KEYS } from '../../../core/music/constants/keys';
import { buildDiatonicChords } from '../../../core/music/theory/chord-theory';
import { resolveRelations } from '../../../core/music/theory/relation-theory';
import { buildMajorScale } from '../../../core/music/theory/scale-theory';

@Injectable()
export class CircleViewStore {
  private readonly selectedIndexState = signal(0);
  private readonly hoveredIndexState = signal<number | null>(null);

  readonly selectedIndex = this.selectedIndexState.asReadonly();
  readonly hoveredIndex = this.hoveredIndexState.asReadonly();
  readonly selectedKey = computed(() => CIRCLE_MAJOR_KEYS[this.selectedIndexState()]);
  readonly selectedScale = computed(() => buildMajorScale(this.selectedKey()));
  readonly selectedChords = computed(() => buildDiatonicChords(this.selectedScale()));
  readonly selectedRelations = computed(() => resolveRelations(this.selectedKey()));

  select(index: number): void {
    const normalizedIndex =
      ((index % CIRCLE_MAJOR_KEYS.length) + CIRCLE_MAJOR_KEYS.length) % CIRCLE_MAJOR_KEYS.length;
    this.selectedIndexState.set(normalizedIndex);
  }

  selectByPitchClass(pitchClass: number): void {
    const index = CIRCLE_MAJOR_KEYS.findIndex((key) => key.tonicPitchClass === pitchClass);
    if (index >= 0) {
      this.select(index);
    }
  }

  selectNext(): void {
    this.select(this.selectedIndexState() + 1);
  }

  selectPrevious(): void {
    this.select(this.selectedIndexState() - 1);
  }

  setHovered(index: number | null): void {
    this.hoveredIndexState.set(index);
  }
}
