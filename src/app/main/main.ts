import { Component, inject, OnInit, signal } from '@angular/core';
import { MainService } from '../services/main.service';
import { IBook } from '../models/book.model';
import { Router } from '@angular/router';
import { ToastService } from '../services/toast.service';

@Component({
  selector: 'app-main',
  imports: [],
  templateUrl: './main.html',
  styleUrl: './main.scss',
})
export class Main implements OnInit {
  private router = inject(Router);

  mainService = inject(MainService);

  toastService = inject(ToastService);

  books = signal<IBook[]>([]);

  showToast = signal<boolean>(false);

  ngOnInit(): void {
    this.loadBooks();
  }

  loadBooks(): void {
    this.mainService.getBooks().subscribe({
      next: (data) => {
        if (data) this.books.set(data);
      },
      error: (err) => {
        console.error("Ошибка получения книг", err);
      }
    });
  }

  getDescription(id: number) {
    this.router.navigate(['description', id]);
  }

  addCart(id: number) {
    this.mainService.addCart(id);
  }

  addLike(id: number) {
    this.mainService.addLike(id);
  }
}
