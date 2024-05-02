import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./articles-list/articles-list.component').then(
        (m) => m.ArticlesListComponent
      ),
  },
  {
    path: ':id',
    loadComponent: () =>
      import('./article-crud/article-crud.component').then(
        (m) => m.ArticleCrudComponent
      ),
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
})
export class ArticlesModule {}
