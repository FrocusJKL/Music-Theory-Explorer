import { MusicalKey } from './key';

export type KeyRelationType = 'dominant' | 'subdominant' | 'relative-minor';

export interface KeyRelation {
  readonly type: KeyRelationType;
  readonly source: MusicalKey;
  readonly target: MusicalKey;
  readonly semitones: number;
}
