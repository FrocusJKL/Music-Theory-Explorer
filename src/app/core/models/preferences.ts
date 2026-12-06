import { isNomenclature, Nomenclature } from './nomenclature';
import { isTheme, Theme } from './theme';
import { DEFAULT_UI_LANGUAGE, isUiLanguage, UiLanguage } from './ui-language';

export interface Preferences {
  readonly theme: Theme;
  readonly language: UiLanguage;
  readonly nomenclature: Nomenclature;
}

export const DEFAULT_PREFERENCES: Preferences = {
  theme: 'dark',
  language: DEFAULT_UI_LANGUAGE,
  nomenclature: 'letters',
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

/**
 * Accepts data read from storage and returns a safe, complete preferences object.
 * Unknown or corrupted values fall back to the app defaults.
 */
export function normalizePreferences(value: unknown): Preferences {
  if (!isRecord(value)) {
    return DEFAULT_PREFERENCES;
  }

  return {
    theme: isTheme(value['theme']) ? value['theme'] : DEFAULT_PREFERENCES.theme,
    language: isUiLanguage(value['language']) ? value['language'] : DEFAULT_PREFERENCES.language,
    nomenclature: isNomenclature(value['nomenclature'])
      ? value['nomenclature']
      : DEFAULT_PREFERENCES.nomenclature,
  };
}
