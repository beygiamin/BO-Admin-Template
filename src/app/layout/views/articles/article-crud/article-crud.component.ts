import { Component, inject } from '@angular/core';
import Quill from 'quill';
import { toolbarOptions } from '../../../../configs/quill/toolbar';
import { ActivatedRoute } from '@angular/router';
import { ArticleService } from '../articles.service';
import { ArticleDetail } from '../models/single-article.interface';
import { Result } from '../../../../shared/models/result..interface';
import { MessageService } from 'primeng/api';
import { CommonModule } from '@angular/common';
import { ArticleModel } from '../models/article.interface';
import { ButtonModule } from 'primeng/button';
import { RippleModule } from 'primeng/ripple';
import { toastErr } from '../../../../configs/toastErr';
import { toastSuccess } from '../../../../configs/toast';
@Component({
  selector: 'app-article-crud',
  standalone: true,
  imports: [CommonModule, ButtonModule, RippleModule],
  templateUrl: './article-crud.component.html',
  styles: ``,
})
export class ArticleCrudComponent {
  quill: Quill | undefined;
  private activatedRoute = inject(ActivatedRoute);
  private _messageService = inject(MessageService);
  articleService = inject(ArticleService<Result<ArticleDetail>>);
  constructor() {
    const id = this.activatedRoute.snapshot.params['id'];
    if (id == 'add') {
      return;
    } else {
      this.articleService.getOneByID(id);
    }
  }
  ngAfterViewInit() {
    this.quill = new Quill('#editor', {
      theme: 'snow',
      modules: {
        toolbar: toolbarOptions,
      },
    });
  }

  get article() {
    return this.articleService.articlesSubject.value.data;
  }

  async post() {
    let article = {} as ArticleModel;
    this.articleService.post<number, ArticleModel>('Article', article).then(
      (res) => {
        this._messageService.add(toastSuccess(res.message));
      },
      (rej) => {
        this._messageService.add(toastErr(rej.message));
      }
    );
  }
}
