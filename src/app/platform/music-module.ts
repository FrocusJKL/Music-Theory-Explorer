import type { Routes } from '@angular/router';

import type { IconName } from '../shared/ui/icon/icon';

/**
 * Stable identifiers for every music module the platform is designed to host.
 * Only modules with a real feature and route may be marked as `available`.
 */
export type MusicModuleId =
  | 'circle-of-fifths'
  | 'chord-explorer'
  | 'scale-explorer'
  | 'interval-trainer'
  | 'ear-training'
  | 'piano-keyboard'
  | 'guitar-fretboard'
  | 'chord-progression-builder'
  | 'music-quiz'
  | 'music-dictionary'
  | 'metronome'
  | 'rhythm-trainer';

export type ModuleCategory = 'explore' | 'practice' | 'reference' | 'rhythm';

interface MusicModuleBase {
  readonly id: MusicModuleId;
  readonly slug: string;
  readonly category: ModuleCategory;
  readonly icon: IconName;
  readonly order: number;
}

export interface AvailableMusicModule extends MusicModuleBase {
  readonly status: 'available';
  readonly loadRoutes: () => Promise<Routes>;
}

export interface PlannedMusicModule extends MusicModuleBase {
  readonly status: 'planned';
}

export type MusicModule = AvailableMusicModule | PlannedMusicModule;

export const MODULE_CATEGORIES: readonly ModuleCategory[] = [
  'explore',
  'practice',
  'reference',
  'rhythm',
];
