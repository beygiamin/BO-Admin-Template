import { Component, ElementRef, ViewChild, inject } from '@angular/core';
import Quill from 'quill';
import { toolbarOptions } from '../../../../configs/quill/toolbar';
import { ActivatedRoute } from '@angular/router';
import { ArticleService } from '../articles.service';
import { ArticleDetail } from '../models/single-article.interface';
import { Result } from '../../../../shared/models/result..interface';
import { MessageService } from 'primeng/api';
import { CommonModule } from '@angular/common';
import { ArticleModel } from '../models/article.interface';
import { toastErr } from '../../../../configs/toastErr';
import { toastSuccess } from '../../../../configs/toast';
import { ButtonModule } from 'primeng/button';
import { RippleModule } from 'primeng/ripple';
import { CrudModule } from '../../../../shared/modules/crud.module';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';

@Component({
  selector: 'app-article-crud',
  standalone: true,
  imports: [CommonModule, ButtonModule, RippleModule, CrudModule],
  templateUrl: './article-crud.component.html',
  styles: ``,
})
export class ArticleCrudComponent {
  @ViewChild('quillContainer') quillContainer: ElementRef | undefined;
  quill: Quill | undefined;
  private activatedRoute = inject(ActivatedRoute);
  private _messageService = inject(MessageService);
  articleService = inject(ArticleService<Result<ArticleDetail>>);
  formGroup: FormGroup | undefined;
  formBuilder = inject(FormBuilder);

  ngOnInit() {
    const id = this.activatedRoute.snapshot.params['id'];
    if (id == 'add') {
      this.setFormControl();
    } else {
      this.articleService.getOneByID(id);
    }
  }
  ngAfterViewInit() {
    this.quill = new Quill(this.quillContainer?.nativeElement, {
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

  setFormControl() {
    this.formGroup = this.formBuilder.group({
      title: [
        null,
        Validators.required,
        Validators.minLength(2),
        Validators.maxLength(60),
      ],
      brief: new FormControl('', [Validators.maxLength(135)]),
      browserTitle: new FormControl('', Validators.required),
      studyTime: new FormControl(''),
      colorCode: new FormControl(''),
      metaDescription: new FormControl(),
    });
  }
}
