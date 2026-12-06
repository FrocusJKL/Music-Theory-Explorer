import { NoteName } from './note-name';
import { MusicalKey } from './key';

export const MAJOR_SCALE_INTERVALS = [0, 2, 4, 5, 7, 9, 11] as const;
export const MAJOR_SCALE_FORMULA = ['W', 'W', 'H', 'W', 'W', 'W', 'H'] as const;

export interface Scale {
  readonly key: MusicalKey;
  readonly notes: readonly NoteName[];
  readonly pitchClasses: readonly number[];
  readonly intervals: typeof MAJOR_SCALE_INTERVALS;
  readonly formula: typeof MAJOR_SCALE_FORMULA;
}
