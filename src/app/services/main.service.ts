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

export class MainService { 
  private restService = inject(RestService);

  private userService = inject(UserService);

  private cartService = inject(CartService);

  private likeService = inject(LikeService);

  getBooks(): Observable<IBook[] | undefined> {
    return this.restService.get<IBook[]>('get-books');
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
