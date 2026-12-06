import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/circle/pages/circle-page/circle-page').then(
        ({ CirclePage }) => CirclePage,
      ),
  },
  {
    path: 'learn',
    loadComponent: () =>
      import('./features/learning/pages/learning-page/learning-page').then(
        ({ LearningPage }) => LearningPage,
      ),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
