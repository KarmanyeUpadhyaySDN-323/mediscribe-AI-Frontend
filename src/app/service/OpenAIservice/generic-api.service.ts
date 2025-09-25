import { environment } from './../../environments/environment.prod';
import {
  HttpClient,
  HttpEvent,
  HttpHeaders,
  HttpResponse,
  HttpErrorResponse,
} from '@angular/common/http';
import { Inject, Injectable } from '@angular/core';

import { Observable, throwError } from 'rxjs';

import { catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class GenericApiService {
  private apiurljsonip = "https://jsonip.com"
  constructor(
    private http: HttpClient,
  ) { }

  private handleError(error: HttpErrorResponse): Observable<never> {
    return throwError(error);
  }

  /** Generic Http get request */
  get<T>(url: string): Observable<HttpResponse<T>> {
    return this.http
      .get<T>(url, {
        observe: 'response',
        responseType: 'json',
      })
      .pipe(catchError(this.handleError));
  }

  /** Generic Http get blob request for download file */
  getBlob(url: string): Observable<any> {
    return this.http.get(url, {
      observe: 'response',
      responseType: 'blob',
    });
  }
  PostBlob(url: string, body: any): Observable<any> {
    return this.http.post(url, body, {
      observe: 'response',
      responseType: 'blob',
    });
  }

  /** Generic Http get blob request for download file */
  postBlob(url: string, body: any): Observable<any> {
    return this.http.post(url, body, {
      observe: 'response',
      responseType: 'blob',
    });
  }

  /** Generic Http delete request */
  delete<T>(url: string): Observable<HttpResponse<T>> {
    //  const fullUrl = `${this.configurationVM.apiGatewaybaseUrl}/${url}`;

    return this.http
      .delete<T>(url, {
        observe: 'response',
        responseType: 'json',
      })
      .pipe(catchError(this.handleError));
  }

  /** Generic Http post request */
  post<T>(url: string, body: any): Observable<HttpResponse<T>> {

    return this.http.post<T>(url, body, {
      observe: 'response',
      responseType: 'json',
    });
  }

  
  postWithNoLoader<T>(url: string, body: any, options: any = {}): Observable<HttpResponse<T>> {
    options = {
      ...options,
      observe: 'response' as 'response', 
      responseType: 'json' as 'json', 
    };
    return this.http.post<T>(url, body, options) as Observable<HttpResponse<T>>;
  }
  
  
  postHeaderFormData<T>(
    url: string,
    formData: FormData
  ): Observable<HttpResponse<T>> {
    let headers = new HttpHeaders();
    headers = headers.set('Content-Type', 'multipart/form-data');
    return this.http.post<T>(url, formData, {
      observe: 'response',
      responseType: 'text' as 'json',
      headers: headers,
    });
  }

  /** Generic Http put request */
  put<T>(url: string, body: any): Observable<HttpResponse<T>> {
    return this.http
      .put<T>(url, body, {
        observe: 'response',
        responseType: 'json',
      })
      .pipe(catchError(this.handleError));
  }

  /** Generic Http put request */
  patch<T>(url: string, body: any): Observable<HttpResponse<T>> {
    return this.http
      .patch<T>(url, body, {
        observe: 'response',
        responseType: 'json',
      })
      .pipe(catchError(this.handleError));
  }

  uploadFile<T>(url: string, formData: FormData): Observable<HttpEvent<T>> {
    const fullUrl = `${environment.presentationApiUrl}/${url}`;

    let headers = new HttpHeaders();
    headers = headers.set('Content-Type', 'multipart/form-data');

    return this.http.post<T>(fullUrl, formData, {
      reportProgress: true,
      observe: 'events',
      responseType: 'json',
      headers: headers,
    });
  }

  uploadBulkFile<T>(url: string, formData: FormData): Observable<HttpEvent<T>> {
    const fullUrl = `${environment.presentationApiUrl}${url}`;

    let headers = new HttpHeaders();
    headers = headers.set('Content-Type', 'multipart/form-data');

    return this.http.post<T>(fullUrl, formData, {
      reportProgress: true,
      observe: 'events',
      responseType: 'json',
      headers: headers,
    });
  }

  uploadImage<T>(url: string, formData: FormData): Observable<T> {
    const fullUrl = `${environment.presentationApiUrl}/${url}`;

    let headers = new HttpHeaders();
    headers = headers.set('Content-Type', 'multipart/form-data');

    return this.http.post<T>(fullUrl, formData, {
      responseType: 'json',
      headers: headers,
    });
  }

  /** Generic Http get request */
  getDirect(url: string) {
    return this.http.get(url, { observe: 'body', responseType: 'blob' });
  }

}
