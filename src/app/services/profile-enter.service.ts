import { Injectable, inject } from '@angular/core';
import { UserService } from '../services/user.service';

@Injectable({
  providedIn: 'root'
})

export class ProfileEnterService { 
    userService = inject(UserService);

    logout(): void { 
        this.userService.logout();
    }
}