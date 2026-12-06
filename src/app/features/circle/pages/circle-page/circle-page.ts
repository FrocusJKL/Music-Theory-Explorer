import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { I18nService } from '../../../../core/services/i18n.service';
import { NomenclatureService } from '../../../../core/services/nomenclature.service';
import { naturalNote, NoteName } from '../../../../core/music/models/note-name';
import { Badge } from '../../../../shared/ui/badge/badge';
import { ButtonDirective } from '../../../../shared/ui/button/button.directive';
import { Icon } from '../../../../shared/ui/icon/icon';
import { PageIntro } from '../../../../shared/ui/page-intro/page-intro';
import { NotePill } from '../../../../shared/music/note-pill/note-pill';
import { CirclePreview } from '../../components/circle-preview/circle-preview';

type RelationTone = 'dominant' | 'subdominant' | 'relative';

interface RelationPreview {
  readonly role: string;
  readonly key: string;
  readonly tone: RelationTone;
}

const C_MAJOR_NOTES: readonly NoteName[] = [
  naturalNote('C'),
  naturalNote('D'),
  naturalNote('E'),
  naturalNote('F'),
  naturalNote('G'),
  naturalNote('A'),
  naturalNote('B'),
];

const A_MINOR = naturalNote('A');
const F_MAJOR = naturalNote('F');
const G_MAJOR = naturalNote('G');
const C_NATURAL = naturalNote('C');

@Component({
  selector: 'app-circle-page',
  imports: [RouterLink, Badge, ButtonDirective, Icon, PageIntro, NotePill, CirclePreview],
  templateUrl: './circle-page.html',
  styleUrl: './circle-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CirclePage {
  private readonly i18n = inject(I18nService);
  private readonly nomenclature = inject(NomenclatureService);

  protected readonly t = this.i18n.t;

  protected readonly notes = computed(() => this.nomenclature.names(C_MAJOR_NOTES));
  protected readonly tonic = computed(() => this.nomenclature.name(C_NATURAL));
  protected readonly signatureShort = '0♯ · 0♭';
  protected readonly signatureLabel = computed(() => this.t().common.noAccidentals);

  protected readonly relations = computed<readonly RelationPreview[]>(() => {
    const t = this.t();

    return [
      {
        role: t.circle.dominant,
        key: `${this.nomenclature.name(G_MAJOR)} ${t.common.major}`,
        tone: 'dominant',
      },
      {
        role: t.circle.subdominant,
        key: `${this.nomenclature.name(F_MAJOR)} ${t.common.major}`,
        tone: 'subdominant',
      },
      {
        role: t.circle.relative,
        key: `${this.nomenclature.name(A_MINOR)} ${t.common.minor}`,
        tone: 'relative',
      },
    ];
  });

  protected readonly previewAriaLabel = computed(
    () =>
      `${this.t().circle.previewBadge}: ${this.tonic()} ${this.t().common.major}. ${this.t().circle.signature}: ${this.signatureLabel()}.`,
  );
}
