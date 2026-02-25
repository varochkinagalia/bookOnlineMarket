import { Injectable, inject } from '@angular/core';
import { CartService } from './cart.service';
import { LikeService } from './like.service';

@Injectable({
  providedIn: 'root'
})

export class LikeBooksService { 
  private cartService = inject(CartService);

  private likeService = inject(LikeService);

  addCart(id: number) {
    this.cartService.add(id);
  }

  deleteLike(id: number) {
    this.likeService.delete(id);
  }
 
  get books() {
    return this.likeService.getBooks();
  }
}
