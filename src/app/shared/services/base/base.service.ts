import { Injectable } from '@angular/core';
import { BaseServiceInterface } from './base-service.interface';
import { Result } from '../../models/result..interface';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { environment } from '../../../../environments/environment';
import { lastValueFrom, map } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export abstract class BaseService<T> implements BaseServiceInterface<T> {
  httpHeaders = new HttpHeaders();
  constructor(private _http: HttpClient) {
    this.httpHeaders.set('Authorization', '');
    this.httpHeaders.set('Accept', 'application/json');
    this.httpHeaders.set('Content-Type', 'application/json');
    this.httpHeaders.set('Access-Control-Allow-Headers', 'Content-Type');
    this.httpHeaders.set('Access-Control-Allow-Origin', '*');
  }

  async get(route: string, filter?: any): Promise<Result<T>> {
    let params;
    if (filter) {
      params = new HttpParams({ fromObject: filter });
    }
    const url = environment.apiUrl + route;
    const res = this._http
      .get<any>(url, { params: params, headers: this.httpHeaders })
      .pipe(
        map((it: Result<T>) => {
          return it;
        })
      );

    return lastValueFrom(res);
  }
}
