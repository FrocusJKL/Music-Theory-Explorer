import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  computed,
  ElementRef,
  inject,
  Injector,
  viewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';

import { ExerciseOption } from '../../../../../core/music/learning/exercise-generator';
import { MusicalKey } from '../../../../../core/music/models/key';
import { buildMajorScale } from '../../../../../core/music/theory/scale-theory';
import { I18nService } from '../../../../../core/services/i18n.service';
import { NomenclatureService } from '../../../../../core/services/nomenclature.service';
import { NotePill } from '../../../../../shared/music/note-pill/note-pill';
import { Badge } from '../../../../../shared/ui/badge/badge';
import { ButtonDirective } from '../../../../../shared/ui/button/button.directive';
import { Icon, IconName } from '../../../../../shared/ui/icon/icon';
import { PageIntro } from '../../../../../shared/ui/page-intro/page-intro';
import { LearningStore } from '../../state/learning.store';

interface PracticeItem {
  readonly icon: IconName;
  readonly label: string;
}

@Component({
  selector: 'app-learning-page',
  imports: [RouterLink, Badge, ButtonDirective, Icon, PageIntro, NotePill],
  providers: [LearningStore],
  templateUrl: './learning-page.html',
  styleUrl: './learning-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LearningPage {
  private readonly i18n = inject(I18nService);
  private readonly nomenclature = inject(NomenclatureService);
  private readonly injector = inject(Injector);
  private readonly nextButton = viewChild<ElementRef<HTMLButtonElement>>('nextButton');
  private readonly questionHeading = viewChild<ElementRef<HTMLHeadingElement>>('questionHeading');

  protected readonly learning = inject(LearningStore);
  protected readonly t = this.i18n.t;
  protected readonly optionLetters = ['A', 'B', 'C', 'D'] as const;

  protected readonly prompt = computed(() => {
    const t = this.t();
    const exercise = this.learning.exercise();
    const subject = this.keyLabel(exercise.subject, t.common.major);

    switch (exercise.type) {
      case 'find-key':
        return t.learning.exerciseFindPrompt;
      case 'relative-minor':
        return `${t.learning.exerciseRelativePrompt} ${subject}?`;
      case 'dominant':
        return `${t.learning.exerciseDominantPrompt} ${subject}?`;
      case 'accidentals': {
        const accidental = exercise.subject.signature.accidental;
        const question =
          accidental === 'sharp'
            ? t.learning.exerciseAccidentalsSharpsPrompt
            : accidental === 'flat'
              ? t.learning.exerciseAccidentalsFlatsPrompt
              : t.learning.exerciseAccidentalsNonePrompt;

        return `${question} ${subject}?`;
      }
    }
  });

  protected readonly scaleNotes = computed(() =>
    this.nomenclature.names(buildMajorScale(this.learning.exercise().subject).notes),
  );

  protected readonly scaleAriaLabel = computed(
    () => `${this.t().learning.scalePreviewAria}: ${this.scaleNotes().join(', ')}`,
  );

  protected readonly explanation = computed(() => {
    const t = this.t();
    const exercise = this.learning.exercise();
    const correct = exercise.options.find((option) => option.correct);

    if (exercise.type === 'relative-minor' && correct?.kind === 'minor') {
      return `${t.learning.explanationRelative} ${this.keyLabel(exercise.subject, t.common.major)} → ${this.keyLabel(correct.key, t.common.minor)}.`;
    }

    if (exercise.type === 'dominant' && correct?.kind === 'major') {
      return `${t.learning.explanationDominant} ${this.keyLabel(correct.key, t.common.major)}.`;
    }

    if (exercise.type === 'accidentals') {
      const notes = this.nomenclature.names(exercise.subject.signature.notes);
      const detail = notes.length > 0 ? notes.join(' · ') : t.common.noAccidentals;
      return `${t.learning.explanationAccidentals} ${detail}.`;
    }

    return `${t.learning.explanationFind} ${this.keyLabel(exercise.subject, t.common.major)}.`;
  });

  protected readonly practiceItems = computed<readonly PracticeItem[]>(() => {
    const t = this.t();

    return [
      { icon: 'target', label: t.learning.practiceFind },
      { icon: 'sparkles', label: t.learning.practiceRelative },
      { icon: 'check', label: t.learning.practiceAccidentals },
      { icon: 'book-open', label: t.learning.practiceDominant },
    ];
  });

  protected optionLabel(option: ExerciseOption): string {
    if (option.kind === 'major') {
      return this.keyLabel(option.key, this.t().common.major);
    }

    if (option.kind === 'minor') {
      return this.keyLabel(option.key, this.t().common.minor);
    }

    return this.countLabel(option.count);
  }

  protected answer(option: ExerciseOption): void {
    if (this.isOptionDisabled(option)) {
      return;
    }

    const wasSolved = this.learning.isSolved();
    this.learning.answer(option.id);

    if (!wasSolved && this.learning.isSolved()) {
      this.focusAfterRender(() => this.nextButton()?.nativeElement);
    }
  }

  protected next(): void {
    this.learning.next();
    this.focusAfterRender(() => this.questionHeading()?.nativeElement);
  }

  protected restart(): void {
    this.learning.restart();
    this.focusAfterRender(() => this.questionHeading()?.nativeElement);
  }

  protected isOptionDisabled(option: ExerciseOption): boolean {
    return this.learning.isSolved() || this.isAttempted(option);
  }

  protected isAttempted(option: ExerciseOption): boolean {
    return this.learning.attemptedOptionIds().includes(option.id);
  }

  private focusAfterRender(target: () => HTMLElement | undefined): void {
    afterNextRender(() => target()?.focus(), { injector: this.injector });
  }

  private countLabel(count: number): string {
    const t = this.t();

    if (count === 0) {
      return t.common.noAccidentals;
    }

    const signature = this.learning.exercise().subject.signature;
    const singular =
      signature.accidental === 'flat'
        ? t.common.flat
        : signature.accidental === 'sharp'
          ? t.common.sharp
          : t.common.accidental;
    const plural =
      signature.accidental === 'flat'
        ? t.common.flats
        : signature.accidental === 'sharp'
          ? t.common.sharps
          : t.common.accidentals;

    return `${count} ${count === 1 ? singular : plural}`;
  }

  private keyLabel(key: MusicalKey, quality: string): string {
    return `${this.nomenclature.name(key.tonic)} ${quality}`;
  }
}
