import type { MusicModule } from '../../platform/music-module';

export const CIRCLE_OF_FIFTHS_MODULE: MusicModule = {
  id: 'circle-of-fifths',
  slug: 'circle-of-fifths',
  category: 'explore',
  icon: 'circle',
  order: 10,
  status: 'available',
  loadRoutes: () =>
    import('./circle-of-fifths.routes').then((module) => module.CIRCLE_OF_FIFTHS_ROUTES),
};
