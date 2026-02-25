import { Component, inject, OnInit, signal } from '@angular/core';
import { Router } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { SearchService } from '../services/search.service';
import { IBook } from '../models/book.model';
import { ToastService } from '../services/toast.service';

@Component({
  selector: 'app-search',
  imports: [],
  templateUrl: './search.html',
  styleUrl: './search.scss',
})
export class Search implements OnInit {
  private route = inject(ActivatedRoute);

  private router = inject(Router);

  searchService = inject(SearchService);
  
  book = signal<IBook | undefined>(undefined);

  isFind = signal<boolean | undefined>(undefined);

  toastService = inject(ToastService);

  showToast = signal<boolean>(false);
  
  ngOnInit(): void { 
    this.getSearch();
  }
  
  getSearch(): void { 
    this.route.paramMap.subscribe(params => {
      const search = params.get('search');
      if (search) {
        this.findBook(search);
      }
    });
  }

  findBook(search: string): void {
    this.searchService.findBook(search).subscribe({
      next: (data: IBook | undefined) => {
        if (data) {
          this.isFind.set(true);
          this.book.set(data);
        }
        else {
          this.isFind.set(false);
        }
      },
      error: (err) => {
        console.error('Ошибка поиска книги:', err);
      }
    });
  }
  
  addCart() {
    const currentBook = this.book();
    if (currentBook) {
      this.searchService.addCart(currentBook.id);
    }
  }

  addLike() {
    const currentBook = this.book();
    if (currentBook) {
      this.searchService.addLike(currentBook.id);
    }
  }

  getDescription(): void {
    const currentBook = this.book();
    if (currentBook) {
      this.router.navigate(['description', currentBook.id]);
    }
  }
}