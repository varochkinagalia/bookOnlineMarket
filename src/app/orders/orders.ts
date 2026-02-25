import { Component, inject } from '@angular/core';
import { OrdersBooksService } from '../services/orders-books.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-orders',
  imports: [],
  templateUrl: './orders.html',
  styleUrl: './orders.scss',
})

export class Orders {
  ordersBooksService = inject(OrdersBooksService);

  private router = inject(Router);

  orders = this.ordersBooksService.orders;

  getDescription(id: number) {
    this.router.navigate(['description', id]);
  }
}