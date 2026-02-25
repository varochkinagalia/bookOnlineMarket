import { Component, inject } from '@angular/core';
import { ProfileLikeService } from '../services/profile-like.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-profile-like',
  imports: [],
  templateUrl: './profile-like.html',
  styleUrl: './profile-like.scss',
})
export class ProfileLike {
  private router = inject(Router);

  profileLikeService = inject(ProfileLikeService);

  books = this.profileLikeService.books;

  getDescription(id: number) {
    this.router.navigate(['description', id]);
  }
}
