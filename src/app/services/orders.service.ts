import { Injectable, inject, effect, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { RestService } from './rest.service';
import { IUser } from '../models/user.model';
import { IOrderUser } from '../models/orderUser.model';
import { IOrdersUser } from '../models/ordersUser.model';
import { UserService } from './user.service';
import { ToastService } from './toast.service';

@Injectable({
  providedIn: 'root'
})

export class OrdersService {
    restService = inject(RestService);

    userService  = inject(UserService);

    toastService = inject(ToastService);

    private orders = signal<IOrdersUser[]>([]);

    getorders() {
        return this.orders;
    }
  
    private ordersCount = signal<number>(0);

    getCount() {
        return this.ordersCount;
    }

    constructor() {
        effect(() => {
            const user = this.userService.user;
            if (user) {
                this.get();
            } 
            else {
                this.orders.set([]);
            }
        });
    }

    get(): void { 
        const user = this.userService.user;
        if (user) {
            this.getOrders(user).subscribe({
                next: (data: IOrdersUser[] | undefined) => {
                    if (data) {
                        this.orders.set(data);
                        this.ordersCount.set(this.orders().length);
                    }
                },
                error: (err) => {
                    console.error('Ошибка получения заказов', err);
                }
            });
        }
    }

    add(userOrder: IOrderUser): void {
        this.addOrders(userOrder).subscribe({
            next: (data: boolean | undefined) => {
                if (data) {
                    this.get();
                    this.toastService.showMessage('Заказ успешно оформлен!');
                }
            },
            error: (err) => {
                console.error('Ошибка добавления заказа', err);
            }
        });
    }

    private getOrders(user: IUser): Observable<IOrdersUser[] | undefined> {
        return this.restService.post('get-orders', user);
    }

    private addOrders(userOrder: IOrderUser): Observable<boolean | undefined> {
        return this.restService.post('add-orders', userOrder);
    }


}