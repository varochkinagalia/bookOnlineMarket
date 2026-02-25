import { Injectable, inject } from '@angular/core';
import { OrdersService } from './orders.service';

@Injectable({
  providedIn: 'root'
})

export class ProfileOrdersService { 
    ordersService = inject(OrdersService);

    get orders() {
        return this.ordersService.getorders();
    }
    
}