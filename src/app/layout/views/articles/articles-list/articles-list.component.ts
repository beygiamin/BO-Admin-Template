import { Component } from '@angular/core';
import { TableModule } from 'primeng/table';
import { ArticleService } from '../articles.service';
import { ArticlesFilter } from './articles-filter';
import { Subscription } from 'rxjs';
import { InputTextModule } from 'primeng/inputtext';
import { Page } from '../../../../shared/models/page.interface';
import { ArticleModel } from '../models/article.interface';
@Component({
  selector: 'app-articles-list',
  standalone: true,
  imports: [TableModule, InputTextModule],
  templateUrl: './articles-list.component.html',
  styles: ``,
})
export class ArticlesListComponent {
  tableData: ArticleModel[] = [] as ArticleModel[];
  tableCols = [
    { field: 'title', header: 'نام' },
    { field: 'groupTitle', header: 'دسته بندی' },
    { field: 'rate', header: 'امتیاز' },
    { field: 'cardImagePath', header: 'تصویر' },
    { field: 'isActive', header: 'وضعیت' },
  ];
  subscription: Subscription | undefined;
  constructor(private _articleService: ArticleService<Page<ArticleModel[]>>) {}

  ngOnInit() {
    this.getArticles();
  }

  ngOnDestroy() {
    this.subscription?.unsubscribe();
  }

  getArticles() {
    this.subscription = this._articleService.filter$.subscribe({
      next: async () => {
        this.tableData = (await this._articleService.getArticles()).data.items;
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
