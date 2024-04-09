import { Component } from '@angular/core';
import { LoginComponent } from './login/login.component';
import { AuthModule } from './auth.module';

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [LoginComponent, AuthModule],
  providers: [],
  templateUrl: './auth.component.html',
  styles: ``,
})
export class AuthComponent {}
