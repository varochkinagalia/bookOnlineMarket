import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { RestService } from './rest.service';

@Injectable({
  providedIn: 'root'
})

export class CatalogService { 
    private restService = inject(RestService);

    getGenres(): Observable<string[] | undefined> {
        return this.restService.get<string[]>('get-genres');
    }
}