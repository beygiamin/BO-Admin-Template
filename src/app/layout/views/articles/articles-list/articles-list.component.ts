import { Component } from '@angular/core';
import { TableModule } from 'primeng/table';
import { ArticleService } from '../articles.service';
import { ArticlesFilter } from './articles-filter';
import { Subscription } from 'rxjs';
@Component({
  selector: 'app-articles-list',
  standalone: true,
  imports: [TableModule],
  templateUrl: './articles-list.component.html',
  styles: ``,
})
export class ArticlesListComponent {
  subscription: Subscription | undefined;
  constructor(private _articleService: ArticleService) {}

  ngOnInit() {
    this.getArticles();
  }

  ngOnDestroy() {
    this.subscription?.unsubscribe();
  }

  getArticles() {
    this.subscription = this._articleService.filter$.subscribe({
      next: () => {
        this._articleService.getArticles();
      },
    });
  }

  get filteredModel() {
    return this._articleService.filterSubject.value;
  }

  set filteredModel(filter: ArticlesFilter) {
    this._articleService.filterSubject.next(filter);
  }
}
