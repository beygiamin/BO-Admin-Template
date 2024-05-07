import { Injectable } from '@angular/core';
import { BaseService } from '../../../shared/services/base/base.service';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject } from 'rxjs';
import { ArticlesFilter } from './articles-list/articles-filter';
import { ArticleModel } from './models/article.interface';

@Injectable({
  providedIn: 'root',
})
export class ArticleService<T> extends BaseService<T> {
  // * Articles
  articlesSubject = new BehaviorSubject<T>({} as T);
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
    this.articlesSubject.next(res.data);
    return res;
  }

  async getOneByID(id: string) {
    let res = await this.get(`Article/details?id=${id}`);
    this.articlesSubject.next(res.data);
    return res;
  }
}
