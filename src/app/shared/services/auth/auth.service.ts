import { Injectable } from '@angular/core';
import { BaseService } from '../base/base.service';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class AuthService extends BaseService<{}> {
  constructor(http: HttpClient) {
    super(http);
  }

  // TODO: ADD LOGIN , SIGN-UP METHOD
}
