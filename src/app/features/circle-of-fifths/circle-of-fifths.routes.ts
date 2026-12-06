import type { Routes } from '@angular/router';

/**
 * Circle of Fifths owns its explorer and its practice subroute while the
 * exercises remain specific to the circle.
 */
export const CIRCLE_OF_FIFTHS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/circle-page/circle-page').then(({ CirclePage }) => CirclePage),
  },
  {
    path: 'practice',
    loadComponent: () =>
      import('./practice/pages/learning-page/learning-page').then(
        ({ LearningPage }) => LearningPage,
      ),
  },
];
