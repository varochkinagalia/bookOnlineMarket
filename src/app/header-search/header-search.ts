import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header-search',
  imports: [FormsModule],
  templateUrl: './header-search.html',
  styleUrl: './header-search.scss',
})
export class HeaderSearch {
  private router = inject(Router);

  search = signal<string | undefined>(undefined);

  error = signal<boolean>(false);

  find(): void {
    if (this.search()) {
      this.router.navigate(['search', this.search()]);
      this.search.set(undefined);
    }
    else {
      this.error.set(true);
      setTimeout(() => {
        this.error.set(false);
      }, 1500);
    }
  }
}
