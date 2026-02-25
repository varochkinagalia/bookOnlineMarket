import { Component, inject } from '@angular/core';
import { ProfileUserService } from '../services/profile-user.service';

@Component({
  selector: 'app-profile-user',
  imports: [],
  templateUrl: './profile-user.html',
  styleUrl: './profile-user.scss',
})
export class ProfileUser {
  profileUserService = inject(ProfileUserService);

  get userEmail() {
    return this.profileUserService.getEmail();
  }
}
