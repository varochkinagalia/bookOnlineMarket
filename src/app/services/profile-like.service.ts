import { Injectable, inject } from '@angular/core';
import { LikeService } from './like.service';

@Injectable({
  providedIn: 'root'
})

export class ProfileLikeService { 
    likeService = inject(LikeService);

    get books() {
        return this.likeService.getBooks();
    }
    
}