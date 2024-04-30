import { Component } from '@angular/core';
import { TableModule } from 'primeng/table';
@Component({
  selector: 'app-articles-list',
  standalone: true,
  imports: [TableModule],
  templateUrl: './articles-list.component.html',
  styles: ``,
})
export class ArticlesListComponent {}
