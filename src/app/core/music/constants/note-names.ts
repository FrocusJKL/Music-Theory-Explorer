import { NoteLetter } from '../models/note-name';

export const SOLFEGE_BY_LETTER: Readonly<Record<NoteLetter, string>> = {
  C: 'Do',
  D: 'Re',
  E: 'Mi',
  F: 'Fa',
  G: 'Sol',
  A: 'La',
  B: 'Si',
};

export function accidentalSymbol(accidental: -2 | -1 | 0 | 1 | 2): string {
  switch (accidental) {
    case -2:
      return '𝄫';
    case -1:
      return '♭';
    case 0:
      return '';
    case 1:
      return '♯';
    case 2:
      return '𝄪';
  }
}
