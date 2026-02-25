import { Component, inject, OnInit, signal } from '@angular/core';
import { CatalogService } from '../services/catalog.service';
import { MatDialogRef } from '@angular/material/dialog';
import { Router } from '@angular/router';

@Component({
  selector: 'app-catalog',
  imports: [],
  templateUrl: './catalog.html',
  styleUrl: './catalog.scss',
})
export class Catalog implements OnInit {
  private router = inject(Router);

  dialogRef = inject(MatDialogRef<Catalog>);

  catalogService = inject(CatalogService);

  genres = signal<string[]>([]);

  ngOnInit(): void { 
    this.getGenres(); 
  }

  getGenres(): void { 
    this.catalogService.getGenres().subscribe({
      next: (data: string[] | undefined) => {
        if (data) this.genres.set(data);
      },
      error: (err) => {
        console.error('Ошибка загрузки жанров:', err);
      }
    });
  }

  close() {
    this.dialogRef.close(Catalog);
  }

  openGenre(genre: string): void { 
    this.close();
    this.router.navigate(['books-of-genre', genre]); 
  }
}
