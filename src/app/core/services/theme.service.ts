import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { effect, inject, Injectable, PLATFORM_ID } from '@angular/core';

import { PreferencesStore } from '../state/preferences.store';

const THEME_COLORS = {
  dark: '#0a0e14',
  light: '#f7f8fb',
} as const;

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly preferences = inject(PreferencesStore);

  constructor() {
    effect(() => {
      const theme = this.preferences.theme();

      if (!isPlatformBrowser(this.platformId)) {
        return;
      }

      const root = this.document.documentElement;
      root.dataset['theme'] = theme;
      root.style.colorScheme = theme;

      this.document
        .querySelector('meta[name="theme-color"]')
        ?.setAttribute('content', THEME_COLORS[theme]);
    });
  }
}
