import { Injectable, inject, signal, effect } from '@angular/core';
import { Observable } from 'rxjs';
import { RestService } from './rest.service';
import { IUserBook } from '../models/userBook.model';
import { IUser } from '../models/user.model';
import { UserService } from './user.service';
import { ToastService } from './toast.service';
import { IBookNumber } from '../models/bookNumber.model';
import { IUserCart } from '../models/userCart.model';

@Injectable({
  providedIn: 'root'
})

export class CartService {
    restService = inject(RestService);

    userService = inject(UserService);

    toastService = inject(ToastService);

    private books = signal<IBookNumber[]>([]);

    getBooks() {
        return this.books;
    }
  
    private cartCount = signal<number>(0);

    getCount() {
        return this.cartCount;
    }
  
    constructor() {
        effect(() => {
            const user = this.userService.user;
            if (user) {
                this.get();
            } 
            else {
                this.books.set([]);
            }
        });
    }

    private getCart(user: IUser): Observable<IBookNumber[] | undefined> {
        return this.restService.post('get-cart', user);
    }

    private addCart(book: IUserBook): Observable<boolean | undefined> {
        return this.restService.post('add-cart', book);
    }

    private deleteCart(book: IUserCart): Observable<boolean | undefined> {
        return this.restService.post('delete-cart', book);
    }

    add(id: number): void {
        const book = this.createUserBook(id);
        if (book) {
            this.addCart(book).subscribe({
                next: (data: boolean | undefined) => {
                    if (data) {
                        this.get();
                        this.toastService.showMessage('Книга добавлена в корзину!');
                    }
                },
                error: (err) => {
                    console.error('Ошибка добавления книги в корзину', err);
                }
            });
        }
    }

    delete(id: number): void {
        const book = this.createUserCart(id);
        if (book) {
            this.deleteCart(book).subscribe({
                next: (data: boolean | undefined) => {
                    if (data) {
                        this.get();
                        this.toastService.showMessage('Книга удалена из корзины!');
                    }
                },
                error: (err) => {
                    console.error('Ошибка удаления книги из корзины', err);
                }
            });
        }
    }

    get(): void { 
        const user = this.userService.user;
        if (user) {
            this.getCart(user).subscribe({
                next: (data: IBookNumber[] | undefined) => {
                    if (data) {
                        this.books.set(data);
                        this.cartCount.set(this.books().length);
                    }
                },
                error: (err) => {
                    console.error('Ошибка получения книг из корзины', err);
                }
            });
        }
    }

    private createUserBook(id: number): IUserBook | null {
        const user: IUser | undefined = this.userService.user;
        if (!user) return null;
        else { 
            const book: IUserBook = {
                bookId: id,
                email: user.email
            };
            return book;
        }
    }

    private createUserCart(id: number): IUserCart | null {
        const user: IUser | undefined = this.userService.user;
        if (!user) return null;
        else { 
            const book: IUserCart = {
                email: user.email,
                id: id
            };
            return book;
        }
    }

}