import { Component, inject, signal } from '@angular/core';
import { LikeBooksService } from '../services/like-books.service';
import { Router } from '@angular/router';
import { ToastService } from '../services/toast.service';

@Component({
  selector: 'app-like',
  imports: [],
  templateUrl: './like.html',
  styleUrl: './like.scss',
})
export class Like {
  likeBooksService = inject(LikeBooksService);

  private router = inject(Router);

  toastService = inject(ToastService);

  books = this.likeBooksService.books;

  showToast = signal<boolean>(false);

  getDescription(id: number) {
    this.router.navigate(['description', id]);
  }

  addCart(id: number) {
    this.likeBooksService.addCart(id);
  }

  deleteLike(id: number) {
    this.likeBooksService.deleteLike(id);
  }

}
