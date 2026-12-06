import { DiatonicChord, ChordQuality } from '../models/chord';
import { Scale } from '../models/scale';

const NUMERALS = ['I', 'ii', 'iii', 'IV', 'V', 'vi', 'vii°'] as const;
const QUALITIES: readonly ChordQuality[] = [
  'major',
  'minor',
  'minor',
  'major',
  'major',
  'minor',
  'diminished',
];

export function buildDiatonicChords(scale: Scale): readonly DiatonicChord[] {
  return scale.notes.map((name, index) => ({
    degree: (index + 1) as DiatonicChord['degree'],
    numeral: NUMERALS[index],
    name,
    quality: QUALITIES[index],
    notes: [scale.notes[index], scale.notes[(index + 2) % 7], scale.notes[(index + 4) % 7]],
    key: scale.key,
  }));
}
