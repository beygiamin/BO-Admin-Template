import { Component, Input } from '@angular/core';
import { LayoutService } from '../service/app.layout.service';
import { MenuService } from '../app-sidebar/menu/menu.service';
import { SidebarModule } from 'primeng/sidebar';
import { RadioButtonModule } from 'primeng/radiobutton';
import { ButtonModule } from 'primeng/button';
import { InputSwitchModule } from 'primeng/inputswitch';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import themes from '../api/themes.json';

const modules = [
  CommonModule,
  SidebarModule,
  RadioButtonModule,
  ButtonModule,
  InputSwitchModule,
  FormsModule,
];
@Component({
  selector: 'app-config',
  standalone: true,
  imports: [modules],
  templateUrl: './app-config.component.html',
})
export class AppConfigComponent {
  @Input() minimal: boolean = false;
  scales: number[] = [12, 13, 14, 15, 16];
  themes = themes;
  constructor(
    public layoutService: LayoutService,
    public menuService: MenuService
  ) {
    const theme: { name: string; colorScheme: string } = JSON.parse(
      localStorage.getItem('theme')!
    );
    if (theme) {
      this.changeTheme(theme.name, theme.colorScheme);
    }
  }

  get visible(): boolean {
    return this.layoutService.state.configSidebarVisible;
  }
  set visible(_val: boolean) {
    this.layoutService.state.configSidebarVisible = _val;
  }

  get scale(): number {
    return this.layoutService.config().scale;
  }
  set scale(_val: number) {
    this.layoutService.config.update((config) => ({
      ...config,
      scale: _val,
    }));
  }

  get menuMode(): string {
    return this.layoutService.config().menuMode;
  }
  set menuMode(_val: string) {
    this.layoutService.config.update((config) => ({
      ...config,
      menuMode: _val,
    }));
  }

  get inputStyle(): string {
    return this.layoutService.config().inputStyle;
  }
  set inputStyle(_val: string) {
    this.layoutService.config().inputStyle = _val;
  }

  get ripple(): boolean {
    return this.layoutService.config().ripple;
  }
  set ripple(_val: boolean) {
    this.layoutService.config.update((config) => ({
      ...config,
      ripple: _val,
    }));
  }

  set theme(val: string) {
    this.layoutService.config.update((config) => ({
      ...config,
      theme: val,
    }));
  }
  get theme(): string {
    return this.layoutService.config().theme;
  }

  set colorScheme(val: string) {
    this.layoutService.config.update((config) => ({
      ...config,
      colorScheme: val,
    }));
  }
  get colorScheme(): string {
    return this.layoutService.config().colorScheme;
  }

  activeTheme(name: string) {
    if (name == this.theme) {
      return true;
    } else {
      return false;
    }
  }
  onConfigButtonClick() {
    this.layoutService.showConfigSidebar();
  }

  changeTheme(theme: string, colorScheme: string) {
    this.theme = theme;
    this.colorScheme = colorScheme;

    this.saveTheme(theme, colorScheme);
  }

  decrementScale() {
    this.scale--;
  }

  incrementScale() {
    this.scale++;
  }

  saveTheme(name: string, scheme: string) {
    const theme = { name: name, colorScheme: scheme };
    localStorage.setItem('theme', JSON.stringify(theme));
  }
}
