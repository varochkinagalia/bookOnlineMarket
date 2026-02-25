import { Injectable, inject } from '@angular/core';
import { OrdersService } from './orders.service';

@Injectable({
  providedIn: 'root'
})

export class OrdersBooksService { 
    private ordersService = inject(OrdersService);

    get orders() {
        return this.ordersService.getorders();
    }
}
