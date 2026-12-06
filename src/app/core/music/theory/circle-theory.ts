import { CIRCLE_MAJOR_KEYS } from '../constants/keys';
import { MusicalKey } from '../models/key';

export function circleMajorKeys(): readonly MusicalKey[] {
  return CIRCLE_MAJOR_KEYS;
}

export function keyAtCircleIndex(index: number): MusicalKey {
  const normalizedIndex =
    ((index % CIRCLE_MAJOR_KEYS.length) + CIRCLE_MAJOR_KEYS.length) % CIRCLE_MAJOR_KEYS.length;
  return CIRCLE_MAJOR_KEYS[normalizedIndex];
}

export function clockwiseKey(key: MusicalKey): MusicalKey {
  if (key.circleIndex === null) {
    throw new Error('Only canonical circle keys have a circle neighbour.');
  }

  return keyAtCircleIndex(key.circleIndex + 1);
}

export function counterClockwiseKey(key: MusicalKey): MusicalKey {
  if (key.circleIndex === null) {
    throw new Error('Only canonical circle keys have a circle neighbour.');
  }

  return keyAtCircleIndex(key.circleIndex - 1);
}
