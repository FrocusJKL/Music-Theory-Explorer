import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

import { I18nService } from '../../core/services/i18n.service';
import { isNomenclature, Nomenclature } from '../../core/models/nomenclature';
import { isUiLanguage, UiLanguage } from '../../core/models/ui-language';
import { PreferencesStore } from '../../core/state/preferences.store';
import { BrandMark } from '../brand-mark/brand-mark';
import { ButtonDirective } from '../../shared/ui/button/button.directive';
import { Icon } from '../../shared/ui/icon/icon';
import {
  SegmentedControl,
  SegmentedOption,
} from '../../shared/ui/segmented-control/segmented-control';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive, BrandMark, ButtonDirective, Icon, SegmentedControl],
  templateUrl: './header.html',
  styleUrl: './header.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Header {
  private readonly i18n = inject(I18nService);

  protected readonly preferences = inject(PreferencesStore);
  protected readonly t = this.i18n.t;

  protected readonly languageOptions = computed<readonly SegmentedOption[]>(() => [
    {
      value: 'es',
      label: 'ES',
      ariaLabel: this.t().header.languageSpanish,
    },
    {
      value: 'en',
      label: 'EN',
      ariaLabel: this.t().header.languageEnglish,
    },
  ]);

  protected readonly nomenclatureOptions = computed<readonly SegmentedOption[]>(() => [
    {
      value: 'letters',
      label: 'C',
      ariaLabel: this.t().header.notationLetters,
    },
    {
      value: 'solfege',
      label: 'Do',
      ariaLabel: this.t().header.notationSolfege,
    },
  ]);

  protected readonly themeActionLabel = computed(() =>
    this.preferences.theme() === 'dark'
      ? this.t().header.themeToLight
      : this.t().header.themeToDark,
  );

  protected onLanguageChange(value: string): void {
    if (isUiLanguage(value)) {
      this.preferences.setLanguage(value satisfies UiLanguage);
    }
  }

  protected onNomenclatureChange(value: string): void {
    if (isNomenclature(value)) {
      this.preferences.setNomenclature(value satisfies Nomenclature);
    }
  }

  protected toggleTheme(): void {
    this.preferences.toggleTheme();
  }
}
