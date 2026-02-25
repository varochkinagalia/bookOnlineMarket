import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header-logo',
  imports: [],
  templateUrl: './header-logo.html',
  styleUrl: './header-logo.scss',
})
export class HeaderLogo {
  private router = inject(Router);
  
  openHome(): void { 
    this.router.navigate(['/']);     
  }
}
