import { Routes } from '@angular/router';
import { AppLayoutComponent } from './layout/app-layout.component';
import { layoutRoutes } from './layout/app-layout.routes';

export const routes: Routes = [
  // {
  //   path: '',
  //   redirectTo: 'crud',
  //   pathMatch: 'full',
  // },
  {
    path: '',
    component: AppLayoutComponent,
    children: layoutRoutes,

    // children: [
    //   { path: '', loadChildren: () => import('./components/dashboard/dashboard.module').then(m => m.DashboardModule) },
    // ]
  },
  {
    path: 'auth',
    loadChildren: () =>
      import('./routes/auth/auth.module').then((m) => m.AuthModule),
  },
  // { path: '**', redirectTo: '/notfound' },
];
