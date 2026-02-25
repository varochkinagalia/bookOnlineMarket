import { Injectable, inject, signal } from '@angular/core';
import { CartService } from './cart.service';
import { IBookNumber } from '../models/bookNumber.model';
import { IBook } from '../models/book.model';

@Injectable({
  providedIn: 'root'
})

export class CartBooksService { 
  private cartService = inject(CartService);

  private selectedBooksId = signal<number[]>([]);

  private selectedBooksIdCount = signal<number>(0);

  private selectedBooksIdSum = signal<number>(0);

  get сount() {
    return this.selectedBooksIdCount;
  }

  get sum() { 
    return this.selectedBooksIdSum;
  }

  getSelectedBooks(): IBook[] { 
    const books = this.books();
    const selectedBooksId = this.selectedBooksId();
    
    return books.filter(book => selectedBooksId.includes(book.number));
  }

  select(id: number) { 
    this.selectedBooksId.update(booksId => {
      
      const isSelected = booksId.includes(id);
      let newBooksId;
      
      if (isSelected) { 
        newBooksId = booksId.filter(bookId => id !== bookId);
      }

      else { 
        newBooksId = [...booksId, id];
      }

      this.selectedBooksIdCount.set(newBooksId.length);
      this.selectedBooksIdSum.set(this.makeSum(newBooksId));

      return newBooksId;
    });
  }

  makeSum(nums: number[]): number { 
    const books = this.books();
    const numbers = nums;

    let sum = 0;

    books.forEach((book: IBookNumber) => {
      if (numbers.includes(book.number)) {
        sum += book.price;
      }
    });

    return sum;
  }

  isSelected(bookId: number): boolean {
    return this.selectedBooksId().includes(bookId);
  }

  deleteCart(id: number) {
    this.update(id);
    this.cartService.delete(id);
  }

  update(id: number) { 
    const isSelected = this.isSelected(id);

    if (isSelected) { 
      this.selectedBooksId.update(booksId => {
        const newBooksId = booksId.filter(bookId => id !== bookId);

        this.selectedBooksIdCount.set(newBooksId.length);
        this.selectedBooksIdSum.set(this.makeSum(newBooksId));

        return newBooksId;
      });
    }
  }
 
  get books() {
    return this.cartService.getBooks();
  }

  deleteSelectedBooks() {
    const selected = [...this.selectedBooksId()];
    
    selected.forEach((id: number) => {
        this.deleteCart(id);
    });
  }
}
