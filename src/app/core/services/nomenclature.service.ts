import { inject, Injectable } from '@angular/core';

import { accidentalSymbol, SOLFEGE_BY_LETTER } from '../music/constants/note-names';
import { NoteName } from '../music/models/note-name';
import { UiLanguage } from '../models/ui-language';
import { PreferencesStore } from '../state/preferences.store';

function verboseAccidental(accidental: NoteName['accidental'], language: UiLanguage): string {
  const words: Readonly<Record<UiLanguage, readonly [string, string, string, string, string]>> = {
    es: ['doble bemol', 'bemol', '', 'sostenido', 'doble sostenido'],
    en: ['double flat', 'flat', '', 'sharp', 'double sharp'],
  };

  return words[language][accidental + 2];
}

/**
 * Formats spelled notes according to the user's notation preference.
 * Note spelling (including enharmonic choices such as E♯) stays in the domain;
 * this service only decides how to present it.
 */
@Injectable({ providedIn: 'root' })
export class NomenclatureService {
  private readonly preferences = inject(PreferencesStore);

  readonly mode = this.preferences.nomenclature;

  name(note: NoteName): string {
    const base = this.mode() === 'solfege' ? SOLFEGE_BY_LETTER[note.letter] : note.letter;

    return `${base}${accidentalSymbol(note.accidental)}`;
  }

  verboseName(note: NoteName): string {
    const base = this.mode() === 'solfege' ? SOLFEGE_BY_LETTER[note.letter] : note.letter;
    const accidental = verboseAccidental(note.accidental, this.preferences.language());

    return accidental ? `${base} ${accidental}` : base;
  }

  names(notes: readonly NoteName[]): string[] {
    return notes.map((note) => this.name(note));
  }
}
