import { Component } from '@angular/core';
import Quill from 'quill';
import { toolbarOptions } from '../../../../configs/quill/toolbar';
@Component({
  selector: 'app-article-crud',
  standalone: true,
  imports: [],
  templateUrl: './article-crud.component.html',
  styles: ``,
})
export class ArticleCrudComponent {
  quill: Quill | undefined;
  ngAfterViewInit() {
    this.quill = new Quill('#editor', {
      theme: 'snow',
      modules: {
        toolbar: toolbarOptions,
      },
      placeholder: 'متن خود را بنویسید',
    });
  }
}
