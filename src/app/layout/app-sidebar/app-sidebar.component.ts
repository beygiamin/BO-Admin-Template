import { Component, ElementRef } from '@angular/core';
import { LayoutService } from '../service/app.layout.service';
import { CommonModule } from '@angular/common';
import { AppMenuComponent } from './menu/menu.component';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, AppMenuComponent],
  templateUrl: './app-sidebar.component.html',
})
export class AppSidebarComponent {
  constructor(public layoutService: LayoutService, public el: ElementRef) {}
}
