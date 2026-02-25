import { Component, inject } from '@angular/core';
import { HeaderActionsService } from '../services/header-actions.service';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { Enter } from '../enter/enter';
import { Authorization } from '../authorization/authorization';

@Component({
  selector: 'app-header-actions',
  imports: [],
  templateUrl: './header-actions.html',
  styleUrl: './header-actions.scss',
})
export class HeaderActions {
  headerActionsService = inject(HeaderActionsService);

  private router = inject(Router);

  private dialog = inject(MatDialog);

  likeCount = this.headerActionsService.likeCount;

  cartCount = this.headerActionsService.cartCount;

  ordersCount = this.headerActionsService.ordersCount;

  openEnter(): void { 
    this.dialog.open(Enter);
  }

  openAuthorization(): void {
    this.dialog.open(Authorization);
  }

  openProfile(): void {
    this.router.navigate(['profile']);
  }

  openLike(): void { 
    this.router.navigate(['like']);
  }

  openOrders() : void { 
    this.router.navigate(['orders']);
  }

  openCart(): void { 
    this.router.navigate(['cart']);
  }
}
