import { Injectable } from '@angular/core';
import { BaseService } from '../../../shared/services/base/base.service';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, tap } from 'rxjs';
import { ArticlesFilter } from './articles-list/articles-filter';
import { ArticleModel } from './models/article.interface';
import { ArticleDetail } from './models/single-article.interface';
import { Page as PageInterface } from '../../../shared/models/page.interface';

class Page<T> implements PageInterface<T> {
  pageNumber!: number;
  pageSize!: number;
  totalPages!: number;
  totalCount!: number;
  hasPreviousPage!: boolean;
  hasNextPage!: boolean;
  items!: T;
}

@Injectable({
  providedIn: 'root',
})
export class ArticleService extends BaseService<
  ArticleDetail | Page<ArticleModel[]>
> {
  // * Articles
  articlesSubject = new BehaviorSubject<ArticleModel[]>([] as ArticleModel[]);
  // * Articles

  // * FILTERS
  filterSubject = new BehaviorSubject<ArticlesFilter>({
    pageIndex: 0,
    pageSize: 25,
    accending: false,
  });
  filter$ = this.filterSubject.asObservable();
  // * FILTERS

  constructor(_http: HttpClient) {
    super(_http);
  }

  async getArticles() {
    let res = await this.get('Article', this.filterSubject.value);

    if (res.data instanceof Page) {
      debugger;
      console.log(res);
    }
  }
}
