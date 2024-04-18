import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./crud.component').then((m) => m.CrudComponent),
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

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CrudModule {}
