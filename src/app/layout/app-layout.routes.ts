import { Routes } from '@angular/router';

export const layoutRoutes: Routes = [
  {
    path: 'articles',
    loadChildren: () =>
      import('../layout/views/articles/articles.module').then(
        (m) => m.ArticlesModule
      ),
  },
  //   {
  //     path: '',
  //     redirectTo: 'login',
  //   },
  //   {
  //     path: '**',
  //     redirectTo: '/notfound',
  //   },
];
