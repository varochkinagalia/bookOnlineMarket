import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { RestService } from './rest.service';
import { UserService } from '../services/user.service';
import { IBook } from '../models/book.model';
import { CartService } from './cart.service';
import { LikeService } from './like.service';

@Injectable({
  providedIn: 'root'
})

export class DescriptionService { 
    userService = inject(UserService);

    restService = inject(RestService);

    cartService = inject(CartService);

    likeService = inject(LikeService);

    findBookOnID(id: number): Observable<IBook | undefined> {
        return this.restService.post('get-book-on-id', id);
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