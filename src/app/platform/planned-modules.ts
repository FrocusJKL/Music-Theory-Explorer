import type { PlannedMusicModule } from './music-module';

/**
 * Metadata for modules that are part of the product vision but have no
 * implementation yet. They add no routes, chunks or focusable navigation.
 */
export const PLANNED_MODULES: readonly PlannedMusicModule[] = [
  {
    id: 'chord-explorer',
    slug: 'chord-explorer',
    category: 'explore',
    icon: 'layers',
    order: 20,
    status: 'planned',
  },
  {
    id: 'scale-explorer',
    slug: 'scale-explorer',
    category: 'explore',
    icon: 'trending-up',
    order: 30,
    status: 'planned',
  },
  {
    id: 'piano-keyboard',
    slug: 'piano-keyboard',
    category: 'explore',
    icon: 'piano',
    order: 40,
    status: 'planned',
  },
  {
    id: 'guitar-fretboard',
    slug: 'guitar-fretboard',
    category: 'explore',
    icon: 'guitar',
    order: 50,
    status: 'planned',
  },
  {
    id: 'chord-progression-builder',
    slug: 'chord-progression-builder',
    category: 'explore',
    icon: 'route',
    order: 60,
    status: 'planned',
  },
  {
    id: 'interval-trainer',
    slug: 'interval-trainer',
    category: 'practice',
    icon: 'move-horizontal',
    order: 70,
    status: 'planned',
  },
  {
    id: 'ear-training',
    slug: 'ear-training',
    category: 'practice',
    icon: 'ear',
    order: 80,
    status: 'planned',
  },
  {
    id: 'music-quiz',
    slug: 'music-quiz',
    category: 'practice',
    icon: 'help-circle',
    order: 90,
    status: 'planned',
  },
  {
    id: 'music-dictionary',
    slug: 'music-dictionary',
    category: 'reference',
    icon: 'book-open',
    order: 100,
    status: 'planned',
  },
  {
    id: 'metronome',
    slug: 'metronome',
    category: 'rhythm',
    icon: 'timer',
    order: 110,
    status: 'planned',
  },
  {
    id: 'rhythm-trainer',
    slug: 'rhythm-trainer',
    category: 'rhythm',
    icon: 'activity',
    order: 120,
    status: 'planned',
  },
];
