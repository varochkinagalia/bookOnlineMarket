import { Component, OnInit, inject, signal } from '@angular/core';
import { IBook } from '../models/book.model';
import { ActivatedRoute } from '@angular/router';
import { DescriptionService } from '../services/description.service';
import { ToastService } from '../services/toast.service';

@Component({
  selector: 'app-description',
  imports: [],
  templateUrl: './description.html',
  styleUrl: './description.scss',
})

export class Description implements OnInit{
  private route = inject(ActivatedRoute);

  descriptionService = inject(DescriptionService);
  
  book = signal<IBook | undefined>(undefined);

  toastService = inject(ToastService);

  showToast = signal<boolean>(false);

  ngOnInit(): void { 
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.findBook(id);
    }
  }

  findBook(id: number): void { 
    this.descriptionService.findBookOnID(id).subscribe({
      next: (data) => {
        if (data) this.book.set(data);
      },
      error: (err) => {
         console.error("Ошибка получения книги по id", err);
      }
    });
  }

  addCart() {
    const book = this.book();
    if (book) {
      this.descriptionService.addCart(book.id);
    }
  }

  addLike() {
    const book = this.book();
    if (book) {
      this.descriptionService.addLike(book.id);
    }
  }
}
