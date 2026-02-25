import { Component, inject, signal } from '@angular/core';
import { CartBooksService } from '../services/cart-books.service';
import { Router } from '@angular/router';
import { ToastService } from '../services/toast.service';

@Component({
  selector: 'app-cart',
  imports: [],
  templateUrl: './cart.html',
  styleUrl: './cart.scss',
})

export class Cart {
  cartBooksService = inject(CartBooksService);

  private router = inject(Router);

  toastService = inject(ToastService);

  books = this.cartBooksService.books;

  selectedCount = this.cartBooksService.сount;

  sum = this.cartBooksService.sum;

  showToast = signal<boolean>(false);

  selectedBookIds = signal<number[]>([]);

  select(id: number) { 
    this.cartBooksService.select(id);
  }

  isSelected(bookId: number): boolean {
    return this.cartBooksService.isSelected(bookId);
  }

  getDescription(id: number) {
    this.router.navigate(['description', id]);
  }

  deleteCart(id: number) {
    this.cartBooksService.deleteCart(id);
  }

  order() { 
    const books = this.cartBooksService.getSelectedBooks();
    this.router.navigate(['make-order'], { 
      state: { 
        books: books,
        sum: this.sum()
      } 
    });
  }
}