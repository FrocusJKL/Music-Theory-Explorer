import type { Routes } from '@angular/router';

import { CIRCLE_OF_FIFTHS_MODULE } from '../features/circle-of-fifths/circle-of-fifths.module';
import type { AvailableMusicModule, MusicModule } from './music-module';
import { PLANNED_MODULES } from './planned-modules';

/**
 * Composition root for the studio catalog. Adding a module means adding its
 * definition here; the shell, home page and router read from this registry.
 */
export const MUSIC_MODULES: readonly MusicModule[] = [
  CIRCLE_OF_FIFTHS_MODULE,
  ...PLANNED_MODULES,
].sort((left, right) => left.order - right.order);

export const AVAILABLE_MODULES: readonly AvailableMusicModule[] = MUSIC_MODULES.filter(
  (module): module is AvailableMusicModule => module.status === 'available',
);

export const MODULE_ROUTES: Routes = AVAILABLE_MODULES.map((module) => ({
  path: module.slug,
  loadChildren: module.loadRoutes,
}));
