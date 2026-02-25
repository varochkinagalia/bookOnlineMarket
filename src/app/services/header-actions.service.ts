import { Injectable, inject } from '@angular/core';
import { UserService } from './user.service';
import { LikeService } from './like.service';
import { CartService } from './cart.service';
import { OrdersService } from './orders.service';

@Injectable({
  providedIn: 'root'
})

export class HeaderActionsService { 
    userService = inject(UserService);

    likeService = inject(LikeService);

    cartService = inject(CartService);

    ordersService = inject(OrdersService);

    isLogged(): boolean {
      return this.userService.isLogged();
    }

    get cartCount() {
      return this.cartService.getCount();
    }

    get likeCount() {
      return this.likeService.getCount();
    }

    get ordersCount() { 
      return this.ordersService.getCount();
    }
}