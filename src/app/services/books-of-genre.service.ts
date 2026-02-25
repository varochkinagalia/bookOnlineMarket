import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { IBook } from '../models/book.model';
import { RestService } from './rest.service';
import { UserService } from './user.service';
import { CartService } from './cart.service';
import { LikeService } from './like.service';

@Injectable({
  providedIn: 'root'
})

export class BooksOfGenreService { 
    private restService = inject(RestService);

    private userService = inject(UserService);

    private cartService = inject(CartService);

    private likeService = inject(LikeService);

    getBooksOfGenre(genre: string): Observable<IBook[] | undefined> {
        return this.restService.post<string, IBook[]>('get-books-of-genre', genre);
    }

    isLogged(): boolean {
        return this.userService.isLogged();
    }

    addCart(id: number) {
        this.cartService.add(id);
    }

    addLike(id: number) {
        this.likeService.add(id);
    }
}

