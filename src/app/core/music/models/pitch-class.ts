export type PitchClass = number;

export function normalizePitchClass(value: number): PitchClass {
  return ((value % 12) + 12) % 12;
}

export function transposePitchClass(pitchClass: PitchClass, semitones: number): PitchClass {
  return normalizePitchClass(pitchClass + semitones);
}
