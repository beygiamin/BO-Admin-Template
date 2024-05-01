import { Injectable } from '@angular/core';
import { BaseService } from '../../../shared/services/base/base.service';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject } from 'rxjs';
import { ArticlesFilter } from './articles-list/articles-filter';

@Injectable({
  providedIn: 'root',
})
export class ArticleService extends BaseService<{}> {
  filterSubject = new BehaviorSubject<ArticlesFilter>({} as ArticlesFilter);
  filter$ = this.filterSubject.asObservable();
  constructor(_http: HttpClient) {
    super(_http);
  }

  async getArticles() {
    const res = await this.get('Article', this.filterSubject.value);
    console.log(res);
  }

  // async getArticleById(id:number) {
  //   const res = await this.get(`Article/${id}`)
  //   console.log(res);

  // }
}
