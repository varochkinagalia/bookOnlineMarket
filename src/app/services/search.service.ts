import { Injectable, inject } from '@angular/core';
import { RestService } from './rest.service';
import { IBook } from '../models/book.model';
import { Observable } from 'rxjs';
import { UserService } from './user.service';
import { CartService } from './cart.service';
import { LikeService } from './like.service';

@Injectable({
  providedIn: 'root'
})

export class SearchService { 
  private restService = inject(RestService);

  private userService = inject(UserService);

  private cartService = inject(CartService);

  private likeService = inject(LikeService);

  findBook(book: string): Observable<IBook | undefined> {
    return this.restService.post<string, IBook>('get-book', book);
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