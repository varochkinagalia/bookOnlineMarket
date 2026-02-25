import { Component, inject, OnInit, signal } from '@angular/core';
import { BooksOfGenreService } from '../services/books-of-genre.service';
import { IBook } from '../models/book.model';
import { Router, ActivatedRoute } from '@angular/router';
import { ToastService } from '../services/toast.service';

@Component({
  selector: 'app-books-of-genre',
  imports: [],
  templateUrl: './books-of-genre.html',
  styleUrl: './books-of-genre.scss',
})

export class BooksOfGenre implements OnInit {
  private router = inject(Router);

  private route = inject(ActivatedRoute);

  booksOfGenreService = inject(BooksOfGenreService);

  genre = signal<string | undefined>(undefined);

  toastService = inject(ToastService);

  showToast = signal<boolean>(false);

  books = signal<IBook[]>([]);

  ngOnInit(): void {
    this.getGenre();
  }

  getGenre(): void {
    this.route.paramMap.subscribe(params => {
      const genre = params.get('genre');
      if (genre) {
        this.genre.set(genre);
        this.loadBooks(genre);
      }
    });
  }

  loadBooks(genre: string): void { 
    this.booksOfGenreService.getBooksOfGenre(genre).subscribe(
      {
        next: (data: IBook[] | undefined)=> {
          if (data) this.books.set(data);
        },
        error: (err) => {
          console.error('Ошибка загрузки книг по заданному жанру:', err);
        }
      }
    );
  }

  addCart(id: number) {
    this.booksOfGenreService.addCart(id);
  }

  addLike(id: number) {
    this.booksOfGenreService.addLike(id);
  }

  getDescription(id: number) {
    this.router.navigate(['description', id]);
  }

}