import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MenuItem, PrimeIcons } from 'primeng/api';
import { LayoutService } from '../../service/app.layout.service';
import { MenuItemComponent } from './menu-item/menu-item.component';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule, MenuItemComponent],
  templateUrl: './menu.component.html',
})
export class AppMenuComponent {
  nav: MenuItem[] = [];
  constructor(public layoutService: LayoutService) {
    this.nav = [
      {
        items: [
          {
            label: 'مقالات',
            icon: PrimeIcons.BOOK,
            routerLink: ['/articles'],
          },
        ],
      },
    ];
  }
}
