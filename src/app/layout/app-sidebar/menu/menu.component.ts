import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PrimeIcons } from 'primeng/api';
import { LayoutService } from '../../service/app.layout.service';
import { MenuItemComponent } from './menu-item/menu-item.component';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule, MenuItemComponent],
  templateUrl: './menu.component.html',
})
export class AppMenuComponent {
  model: any[] = [];
  constructor(public layoutService: LayoutService) {
    this.model = [
      {
        label: '',
        items: [
          {
            label: 'Dashboard',
            icon: PrimeIcons.HOME,
            routerLink: ['/'],
          },
          {
            label: 'Articles',
            icon: PrimeIcons.BOOK,
            routerLink: ['/articles'],
          },
        ],
      },
      // {
      //   label: 'مقالات',
      //   items: [

      //   ],
      // },
    ];
  }
}
