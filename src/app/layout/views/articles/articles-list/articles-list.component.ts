import { Component, inject } from '@angular/core';
import { TableModule } from 'primeng/table';
import { ArticleService } from '../articles.service';
import { ArticlesFilter } from './articles-filter';
import { Subscription } from 'rxjs';
import { InputTextModule } from 'primeng/inputtext';
import { Page } from '../../../../shared/models/page.interface';
import { ArticleModel } from '../models/article.interface';
import { ButtonModule } from 'primeng/button';
import { RippleModule } from 'primeng/ripple';
import { ToolbarModule } from 'primeng/toolbar';
import { CommonModule } from '@angular/common';
import { MessageService } from 'primeng/api';
import { toastSuccess } from '../../../../configs/toast';
import { toastErr } from '../../../../configs/toastErr';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-articles-list',
  standalone: true,
  imports: [
    TableModule,
    InputTextModule,
    ButtonModule,
    RippleModule,
    CommonModule,
    ToolbarModule,
    RouterLink,
  ],
  templateUrl: './articles-list.component.html',
  styles: ``,
})
export class ArticlesListComponent {
  articleService = inject(ArticleService<Page<ArticleModel[]>>);
  private _messageService = inject(MessageService);
  tableCols = [
    { field: 'cardImagePath', header: 'تصویر' },
    { field: 'title', header: 'نام' },
    { field: 'groupTitle', header: 'دسته بندی' },
    { field: 'publishDate', header: 'تاریخ انتشار' },
    { field: 'isActive', header: 'وضعیت' },
  ];
  subscription: Subscription | undefined;
  constructor() {}

  ngOnInit() {
    this.getArticles();
  }

  ngOnDestroy() {
    this.subscription?.unsubscribe();
  }

  getArticles() {
    this.subscription = this.articleService.filter$.subscribe({
      next: async () => {
        await this.articleService.getArticles();
      },
    });
  }

  get filteredModel() {
    return this.articleService.filterSubject.value;
  }

  set filteredModel(filter: ArticlesFilter) {
    this.articleService.filterSubject.next(filter);
  }

  async deleteOne(id: number) {
    this.articleService.deleteOneByID('Article', id).then(
      (res) => {
        if (res.success) {
          this._messageService.add(toastSuccess(res.message));
          this.articleService.getArticles();
          return;
        } else {
          this._messageService.add(toastErr(res.message));
        }
      },
      (rej) => {
        this._messageService.add(toastErr(rej.message));
      }
    );
  }
}
