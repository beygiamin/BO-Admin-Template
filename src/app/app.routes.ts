import { Routes } from '@angular/router';
import { AppLayoutComponent } from './layout/app-layout.component';

export const routes: Routes = [
  {
    path: '',
    component: AppLayoutComponent,
    // children: [
    //   { path: '', loadChildren: () => import('./components/dashboard/dashboard.module').then(m => m.DashboardModule) },
    // ]
  },
  {
    path: 'auth',
    loadComponent: () =>
      import('./routes/auth/auth.component').then((m) => m.AuthComponent),
  },
  // { path: '**', redirectTo: '/notfound' },
];
