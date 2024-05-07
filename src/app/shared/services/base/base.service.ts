import { Injectable } from '@angular/core';
import { BaseServiceInterface } from './base-service.interface';
import { Result } from '../../models/result..interface';
import {
  HttpClient,
  HttpErrorResponse,
  HttpHeaders,
  HttpParams,
} from '@angular/common/http';
import { environment } from '../../../../environments/environment';
import { catchError, lastValueFrom, map, throwError } from 'rxjs';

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

  post<T, B>(route: string, body: B) {
    const url = environment.apiUrl + route;
    const res = this._http
      .post<Result<T>>(url, body, { headers: this.httpHeaders })
      .pipe(
        map((it) => {
          return it;
        }),
        catchError(this.handleError)
      );
    return lastValueFrom(res);
  }
  deleteOneByID(route: string, id: number) {
    const url = environment.apiUrl + route;
    // return this._http.delete<Result<string>>(url + '/' + id, {
    //   headers: this.httpHeaders,
    // });
    const res = this._http
      .delete<Result<string>>(url + '/' + id, {
        headers: this.httpHeaders,
      })
      .pipe(catchError(this.handleError));
    return lastValueFrom(res);
  }

  async get(route: string, filter?: any): Promise<Result<T>> {
    let params;
    if (filter) {
      params = new HttpParams({ fromObject: filter });
    }
    const url = environment.apiUrl + route;
    const res = this._http
      .get<Result<T>>(url, { params: params, headers: this.httpHeaders })
      .pipe(
        map((it: Result<T>) => {
          return it;
        }),
        catchError(this.handleError)
      );

    return lastValueFrom(res);
  }

  private handleError(error: HttpErrorResponse) {
    // if (error.status === 0) {
    //   // A client-side or network error occurred. Handle it accordingly.
    // } else {
    //   // The backend returned an unsuccessful response code.
    //   // The response body may contain clues as to what went wrong.
    // }
    // Return an observable with a user-facing error message.
    return throwError(
      () => new Error('عملیات با خطا مواجه شد لطفا دوباره تلاش کنید')
    );
  }
}
