import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})

export class RestService {
    private http = inject(HttpClient);
    private SERVER_URL = 'http://localhost:3000/';

    get<T>(url: string): Observable<T | undefined> {
        const api = `${this.SERVER_URL}${url}`;
        return this.http.get<T>(api).pipe(
            catchError((error) => {
                console.error(`Get error for ${url}:`, error.message);
                return throwError(() => new Error(`Failed to ${url}`));
            })
        );
    };

    post<R, T>(url: string, data: R): Observable<T | undefined> {
        const api = `${this.SERVER_URL}${url}`;
        return this.http.post<T>(api, { data }).pipe(
            catchError((error) => {
                console.error(`Post error for ${url}:`, error.message);
                return throwError(() => new Error(`Failed to ${url}`));
            })
        );
    }
}