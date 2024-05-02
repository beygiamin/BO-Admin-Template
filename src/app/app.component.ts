import { Component, ViewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PrimeNGConfig } from 'primeng/api';
import { AppConfigComponent } from './layout/app-config/app-config.component';
import { LayoutService } from './layout/service/app.layout.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
})
export class AppComponent {
  title = 'BO-Admin-Template';

  constructor(
    private _primengConfig: PrimeNGConfig,
    private _layoutService: LayoutService
  ) // private _startupService:
  {}

  ngOnInit() {
    this._primengConfig.ripple = true;
  }

  ngAfterViewInit() {
    const theme: { name: string; colorScheme: string } = JSON.parse(
      localStorage.getItem('theme')!
    );
    if (theme) {
      this.changeTheme(theme.name, theme.colorScheme);
    }
  }
  set theme(val: string) {
    this._layoutService.config.update((config) => ({
      ...config,
      theme: val,
    }));
  }
  set colorScheme(val: string) {
    this._layoutService.config.update((config) => ({
      ...config,
      colorScheme: val,
    }));
  }
  changeTheme(theme: string, colorScheme: string) {
    this.theme = theme;
    this.colorScheme = colorScheme;
  }
}
