import { Component } from '@angular/core';
import { LoginComponent } from './login/login.component';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [LoginComponent, RouterOutlet],
  providers: [],
  templateUrl: './auth.component.html',
  styles: ``,
})
export class AuthComponent {}
