import { Routes } from '@angular/router';

import { MODULE_ROUTES } from './platform/module-registry';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/home/pages/studio-home/studio-home').then(({ StudioHome }) => StudioHome),
  },
  ...MODULE_ROUTES,
  {
    // Legacy link kept so old bookmarks keep working.
    path: 'learn',
    redirectTo: 'circle-of-fifths/practice',
  },
  {
    path: '**',
    redirectTo: '',
  },
];
