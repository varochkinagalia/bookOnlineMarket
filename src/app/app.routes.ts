import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Description } from './description/description';
import { BooksOfGenre } from './books-of-genre/books-of-genre';
import { Search } from './search/search';
import { Profile } from './profile/profile';
import { Like } from './like/like';
import { Cart } from './cart/cart';
import { MakeOrder } from './make-order/make-order';
import { Orders } from './orders/orders';

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'description/:id', component: Description },
    { path: 'books-of-genre/:genre', component: BooksOfGenre },
    { path: 'search/:search', component: Search },
    { path: 'profile', component: Profile },
    { path: 'like', component: Like },
    { path: 'cart', component: Cart },
    { path: 'make-order', component: MakeOrder },
    { path: 'orders', component: Orders }
];
