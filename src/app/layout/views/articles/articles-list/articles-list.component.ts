import { Component } from '@angular/core';
import { TableModule } from 'primeng/table';
import { ArticleService } from '../articles.service';
import { ArticlesFilter } from './articles-filter';
import { Subscription } from 'rxjs';
import { InputTextModule } from 'primeng/inputtext';
@Component({
  selector: 'app-articles-list',
  standalone: true,
  imports: [TableModule, InputTextModule],
  templateUrl: './articles-list.component.html',
  styles: ``,
})
export class ArticlesListComponent {
  tableData = [
    {
      name: 'سلام',
      groupTitle: 'گروه 1',
      rating: '5',
      image: 'arya-blue.png',
      isActive: true,
    },
  ];
  tableCols = [
    { field: 'name', header: 'نام' },
    { field: 'groupTitle', header: 'دسته بندی' },
    { field: 'rating', header: 'امتیاز' },
    { field: 'image', header: 'تصویر' },
    { field: 'isActive', header: 'وضعیت' },
  ];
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
