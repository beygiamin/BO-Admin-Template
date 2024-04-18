import { Routes } from '@angular/router';

export const layoutRoutes: Routes = [
  {
    path: 'crud',
    loadChildren: () =>
      import('./views/crud/crud.module').then((m) => m.CrudModule),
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
