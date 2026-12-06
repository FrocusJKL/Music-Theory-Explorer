import { computed, effect, inject, Injectable, signal } from '@angular/core';

import { PREFERENCES_STORAGE_KEY } from '../constants/storage';
import { DEFAULT_PREFERENCES, normalizePreferences, Preferences } from '../models/preferences';
import { Nomenclature } from '../models/nomenclature';
import { Theme } from '../models/theme';
import { UiLanguage } from '../models/ui-language';
import { StorageService } from '../services/storage.service';

function loadPreferences(storage: StorageService): Preferences {
  const stored = storage.getItem(PREFERENCES_STORAGE_KEY);
  if (!stored) {
    return DEFAULT_PREFERENCES;
  }

  try {
    return normalizePreferences(JSON.parse(stored));
  } catch {
    return DEFAULT_PREFERENCES;
  }
}

/**
 * Single source of truth for user preferences.
 * The public API is read-only; mutations go through intention-revealing methods.
 */
@Injectable({ providedIn: 'root' })
export class PreferencesStore {
  private readonly storage = inject(StorageService);
  private readonly state = signal<Preferences>(loadPreferences(this.storage));

  readonly theme = computed(() => this.state().theme);
  readonly language = computed(() => this.state().language);
  readonly nomenclature = computed(() => this.state().nomenclature);

  constructor() {
    effect(() => {
      this.storage.setItem(PREFERENCES_STORAGE_KEY, JSON.stringify(this.state()));
    });
  }

  setTheme(theme: Theme): void {
    this.state.update((state) => ({ ...state, theme }));
  }

  toggleTheme(): void {
    this.setTheme(this.theme() === 'dark' ? 'light' : 'dark');
  }

  setLanguage(language: UiLanguage): void {
    this.state.update((state) => ({ ...state, language }));
  }

  setNomenclature(nomenclature: Nomenclature): void {
    this.state.update((state) => ({ ...state, nomenclature }));
  }
}
