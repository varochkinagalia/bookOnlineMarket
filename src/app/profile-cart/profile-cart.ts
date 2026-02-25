import { Component, inject } from '@angular/core';
import { ProfileCartService } from '../services/profile-cart.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-profile-cart',
  imports: [],
  templateUrl: './profile-cart.html',
  styleUrl: './profile-cart.scss',
})
export class ProfileCart {
  private router = inject(Router);

  profileCartService = inject(ProfileCartService);

  books = this.profileCartService.books;

  getDescription(id: number) {
    this.router.navigate(['description', id]);
  }
}
