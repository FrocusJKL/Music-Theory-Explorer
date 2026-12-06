import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { I18nService } from '../../../../core/services/i18n.service';
import { NomenclatureService } from '../../../../core/services/nomenclature.service';
import { COMMON_PROGRESSIONS } from '../../../../core/music/constants/progressions';
import { ChordQuality } from '../../../../core/music/models/chord';
import { Badge } from '../../../../shared/ui/badge/badge';
import { ButtonDirective } from '../../../../shared/ui/button/button.directive';
import { Icon } from '../../../../shared/ui/icon/icon';
import { PageIntro } from '../../../../shared/ui/page-intro/page-intro';
import { NotePill } from '../../../../shared/music/note-pill/note-pill';
import { PianoKeyboard } from '../../../../shared/music/piano-keyboard/piano-keyboard';
import { CirclePreview } from '../../components/circle-preview/circle-preview';
import { CircleViewStore } from '../../state/circle-view.store';

type RelationTone = 'dominant' | 'subdominant' | 'relative';

interface RelationPreview {
  readonly role: string;
  readonly key: string;
  readonly tone: RelationTone;
}

@Component({
  selector: 'app-circle-page',
  imports: [
    RouterLink,
    Badge,
    ButtonDirective,
    Icon,
    PageIntro,
    NotePill,
    PianoKeyboard,
    CirclePreview,
  ],
  providers: [CircleViewStore],
  templateUrl: './circle-page.html',
  styleUrl: './circle-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CirclePage {
  private readonly i18n = inject(I18nService);
  private readonly nomenclature = inject(NomenclatureService);
  protected readonly circle = inject(CircleViewStore);

  protected readonly t = this.i18n.t;

  protected readonly notes = computed(() =>
    this.nomenclature.names(this.circle.selectedScale().notes),
  );
  protected readonly tonic = computed(() =>
    this.nomenclature.name(this.circle.selectedKey().tonic),
  );
  protected readonly signatureShort = computed(() => {
    const signature = this.circle.selectedKey().signature;
    return signature.count === 0
      ? '0♯ · 0♭'
      : signature.accidental === 'sharp'
        ? `${signature.count}♯`
        : `${signature.count}♭`;
  });
  protected readonly signatureLabel = computed(() => {
    const signature = this.circle.selectedKey().signature;
    if (signature.count === 0) {
      return this.t().common.noAccidentals;
    }

    const name =
      signature.count === 1
        ? signature.accidental === 'sharp'
          ? this.t().common.sharp
          : this.t().common.flat
        : signature.accidental === 'sharp'
          ? this.t().common.sharps
          : this.t().common.flats;
    return `${signature.count} ${name}`;
  });

  protected readonly relations = computed<readonly RelationPreview[]>(() => {
    const t = this.t();

    return [
      {
        role: t.circle.dominant,
        key: `${this.nomenclature.name(this.circle.selectedRelations()[0].target.tonic)} ${t.common.major}`,
        tone: 'dominant',
      },
      {
        role: t.circle.subdominant,
        key: `${this.nomenclature.name(this.circle.selectedRelations()[1].target.tonic)} ${t.common.major}`,
        tone: 'subdominant',
      },
      {
        role: t.circle.relative,
        key: `${this.nomenclature.name(this.circle.selectedRelations()[2].target.tonic)} ${t.common.minor}`,
        tone: 'relative',
      },
    ];
  });

  protected readonly signatureNotes = computed(() =>
    this.nomenclature.names(this.circle.selectedKey().signature.notes),
  );

  protected readonly chords = computed(() =>
    this.circle.selectedChords().map((chord) => ({
      ...chord,
      name: this.nomenclature.name(chord.name),
      notes: this.nomenclature.names(chord.notes),
      quality: this.qualityLabel(chord.quality),
    })),
  );

  protected readonly progressions = computed(() =>
    COMMON_PROGRESSIONS.map((progression) => ({
      ...progression,
      description: this.progressionDescription(progression.id),
    })),
  );

  protected readonly previewAriaLabel = computed(
    () =>
      `${this.t().circle.previewBadge}: ${this.tonic()} ${this.t().common.major}. ${this.t().circle.signature}: ${this.signatureLabel()}.`,
  );

  protected readonly selectionAnnouncement = computed(
    () =>
      `${this.tonic()} ${this.t().common.major}, ${this.t().circle.signature}: ${this.signatureLabel()}.`,
  );

  protected selectRelation(index: number): void {
    const relation = this.circle.selectedRelations()[index];
    if (relation) {
      this.circle.selectByPitchClass(relation.target.tonicPitchClass);
    }
  }

  private qualityLabel(quality: ChordQuality): string {
    const t = this.t();
    return quality === 'major'
      ? t.circle.chordMajor
      : quality === 'minor'
        ? t.circle.chordMinor
        : t.circle.chordDiminished;
  }

  private progressionDescription(id: string): string {
    const t = this.t().learning;
    const descriptions: Readonly<Record<string, string>> = {
      'one-four-five': t.progressionOneFourFive,
      'two-five-one': t.progressionTwoFiveOne,
      'one-five-six-four': t.progressionOneFiveSixFour,
      'twelve-bar-blues': t.progressionTwelveBarBlues,
    };

    return descriptions[id] ?? '';
  }
}
