import { Injectable, inject } from '@angular/core';
import { OrdersService } from './orders.service';
import { IOrderUser } from '../models/orderUser.model';
import { IUserInfo } from '../models/userInfo.model';
import { IBook } from '../models/book.model';
import { UserService } from './user.service';
import { CartBooksService } from './cart-books.service';

@Injectable({
  providedIn: 'root'
})

export class MakeOrderService {
    cartBooksService = inject(CartBooksService);

    userService = inject(UserService);

    ordersService = inject(OrdersService);

    delete() { 
        this.cartBooksService.deleteSelectedBooks();
    }

    addOrder(userInfo: IUserInfo, books: IBook[], sum: number) { 
        if (this.userService.user) {
            const order: IOrderUser = { 
                email: this.userService.user.email,
                books: books,
                sum: sum,
                userInfo: userInfo
            }
            this.ordersService.add(order);
        }
    }

    check(fio: string, phone: string, city: string, street: string, house: string): string {
        let result = '';

        const checkfio = this.checkFio(fio);
        const checkphone = this.checkPhone(phone);
        const checkcity = this.checkCity(city);
        const checkstreet = this.checkStreet(street);
        const checkhouse = this.checkHouse(house);

        if (!checkfio) { result += "ФИО должно содержать фамилию, имя и отчество. "; }
        if (!checkphone) { result += "Телефон должен быть в формате +7 (910) 123-45-67. "; }
        if (!checkcity) { result += "Город не может быть пустым. "; }
        if (!checkstreet) { result += "Улица не может быть пустой. "; }
        if (!checkhouse) { result += "Дом не может быть пустым и является числом. "; }      

        return result;
    }

    checkFio(fio: string): boolean { 
        const words = fio.trim().split(' ');
        return words.length === 3 && words.every(word => word.length >= 2);
    }

    checkPhone(phone: string): boolean { 
        const rule = /^(\+7|8)?[\s-]?\(?\d{3}\)?[\s-]?\d{3}[\s-]?\d{2}[\s-]?\d{2}$/;
        return rule.test(phone.trim());
    }

    checkCity(city: string): boolean { 
        return city.trim().length >= 2;
    }

    checkStreet(street: string): boolean { 
        return street.trim().length >= 3;
    }

    checkHouse(house: string): boolean { 
        const houseNum = Number(house);
        return !isNaN(houseNum) && houseNum > 0;
    }
}