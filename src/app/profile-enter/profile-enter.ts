import { Component, inject } from '@angular/core';
import { ProfileEnterService } from '../services/profile-enter.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-profile-enter',
  imports: [],
  templateUrl: './profile-enter.html',
  styleUrl: './profile-enter.scss',
})
export class ProfileEnter {
  profileEnterService = inject(ProfileEnterService);

  private router = inject(Router);

  logout(): void { 
    this.profileEnterService.logout();
    this.router.navigate(['/']);
  }

}
