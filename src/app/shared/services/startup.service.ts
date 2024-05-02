import { Injectable } from '@angular/core';
import { AuthService } from './auth/auth.service';

@Injectable({
  providedIn: 'root',
})
export class StartupService {
  constructor(private _auth: AuthService) {}

  // TODO : GET STARTING VALUES LIKE TABLETYPES
}
