import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { naturalNote, NoteName } from '../../../../core/music/models/note-name';
import { I18nService } from '../../../../core/services/i18n.service';
import { NomenclatureService } from '../../../../core/services/nomenclature.service';
import { Badge } from '../../../../shared/ui/badge/badge';
import { ButtonDirective } from '../../../../shared/ui/button/button.directive';
import { Icon, IconName } from '../../../../shared/ui/icon/icon';
import { PageIntro } from '../../../../shared/ui/page-intro/page-intro';

interface PracticeOption {
  readonly label: string;
  readonly correct: boolean;
}

interface PracticeItem {
  readonly icon: IconName;
  readonly label: string;
}

const G_MAJOR = naturalNote('G');
const E_MINOR = naturalNote('E');
const B_MINOR = naturalNote('B');
const D_MAJOR = naturalNote('D');
const C_MAJOR = naturalNote('C');

@Component({
  selector: 'app-learning-page',
  imports: [RouterLink, Badge, ButtonDirective, Icon, PageIntro],
  templateUrl: './learning-page.html',
  styleUrl: './learning-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LearningPage {
  private readonly i18n = inject(I18nService);
  private readonly nomenclature = inject(NomenclatureService);

  protected readonly t = this.i18n.t;
  protected readonly optionLetters = ['A', 'B', 'C', 'D'] as const;

  protected readonly question = computed(() => {
    const t = this.t();
    return `${t.learning.questionPrefix} ${this.keyLabel(G_MAJOR, t.common.major)}${t.learning.questionSuffix}`;
  });

  protected readonly options = computed<readonly PracticeOption[]>(() => {
    const t = this.t();

    return [
      { label: this.keyLabel(E_MINOR, t.common.minor), correct: true },
      { label: this.keyLabel(B_MINOR, t.common.minor), correct: false },
      { label: this.keyLabel(D_MAJOR, t.common.major), correct: false },
      { label: this.keyLabel(C_MAJOR, t.common.major), correct: false },
    ];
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

  private keyLabel(note: NoteName, quality: string): string {
    return `${this.nomenclature.name(note)} ${quality}`;
  }
}
