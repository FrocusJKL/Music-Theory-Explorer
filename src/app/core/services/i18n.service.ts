import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { computed, effect, inject, Injectable, PLATFORM_ID } from '@angular/core';

import { TRANSLATIONS } from '../i18n/translations';
import { PreferencesStore } from '../state/preferences.store';

@Injectable({ providedIn: 'root' })
export class I18nService {
  private readonly document = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly preferences = inject(PreferencesStore);

  readonly language = this.preferences.language;
  readonly t = computed(() => TRANSLATIONS[this.language()]);

  constructor() {
    effect(() => {
      const translations = this.t();
      const language = this.language();

      if (!isPlatformBrowser(this.platformId)) {
        return;
      }

      this.document.documentElement.lang = language;
      this.document.title = translations.meta.title;
      this.document
        .querySelector('meta[name="description"]')
        ?.setAttribute('content', translations.meta.description);
    });
  }
}
