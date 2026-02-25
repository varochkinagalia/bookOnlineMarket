import { Injectable, inject } from '@angular/core';
import { CartService } from './cart.service';

@Injectable({
  providedIn: 'root'
})

export class ProfileCartService { 
    cartService = inject(CartService);

    get books() {
        return this.cartService.getBooks();
    }
}