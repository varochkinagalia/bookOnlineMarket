import { Injectable, inject } from '@angular/core';
import { UserService } from '../services/user.service';

@Injectable({
  providedIn: 'root'
})

export class ProfileUserService { 
    userService = inject(UserService);

    getEmail(): string | undefined { 
        const user = this.userService.user;
        if (user) return user.email;
        else {
            return undefined;
        }
    }
    
}