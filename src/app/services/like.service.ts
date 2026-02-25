import { Injectable, inject, signal, effect } from '@angular/core';
import { Observable } from 'rxjs';
import { IBook } from '../models/book.model';
import { RestService } from './rest.service';
import { IUserBook } from '../models/userBook.model';
import { IUser } from '../models/user.model';
import { UserService } from './user.service';
import { ToastService } from './toast.service';

@Injectable({
  providedIn: 'root'
})

export class LikeService {
    restService = inject(RestService);

    userService = inject(UserService);

    toastService = inject(ToastService);

    private books = signal<IBook[]>([]);

    getBooks() {
        return this.books;
    }
  
    private likeCount = signal<number>(0);

    getCount() {
        return this.likeCount;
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

    getLike(user: IUser): Observable<IBook[] | undefined> {
        return this.restService.post('get-like', user);
    }

    addLike(book: IUserBook): Observable<boolean | undefined> {
        return this.restService.post('add-like', book);
    }

    deleteLike(book: IUserBook): Observable<boolean | undefined> {
        return this.restService.post('delete-like', book);
    }

    add(id: number): void {
        const book = this.createUserBook(id);
        if (book) {
            this.addLike(book).subscribe({
                next: (data: boolean | undefined) => {
                    if (data) {
                        this.get();
                        this.toastService.showMessage('Книга добавлена в понравившиеся!');
                    }
                    else if (data === false) {
                        this.toastService.showMessage('Книга уже добавлена в понравившиеся!');
                    }
                },
                error: (err) => {
                    console.error('Ошибка добавления книги в понравившиеся', err);
                }
            });
        }
    }

    delete(id: number): void {
        const book = this.createUserBook(id);
        if (book) {
            this.deleteLike(book).subscribe({
                next: (data: boolean | undefined) => {
                    if (data === true) {
                        this.get();
                        this.toastService.showMessage('Книга удалена из понравившихся!');
                    }
                },
                error: (err) => {
                    console.error('Ошибка удаления книги из понравившихся', err);
                }
            });
        }
    }

    get(): void { 
        const user = this.userService.user;
        if (user) {
            this.getLike(user).subscribe({
                next: (data: IBook[] | undefined) => {
                    if (data) {
                        this.books.set(data);
                        this.likeCount.set(this.books().length);
                    }
                },
                error: (err) => {
                    console.error('Ошибка получения понравившихся книг', err);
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
}