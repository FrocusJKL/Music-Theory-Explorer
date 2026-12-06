import { NoteName } from './note-name';
import { MusicalKey } from './key';

export type ChordQuality = 'major' | 'minor' | 'diminished';

export interface DiatonicChord {
  readonly degree: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  readonly numeral: 'I' | 'ii' | 'iii' | 'IV' | 'V' | 'vi' | 'vii°';
  readonly name: NoteName;
  readonly quality: ChordQuality;
  readonly notes: readonly NoteName[];
  readonly key: MusicalKey;
}
