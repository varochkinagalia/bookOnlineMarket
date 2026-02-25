import { IBook } from "./book.model";

export interface IOrdersUser { 
    id: number,
    books: IBook[],
    sum: number,
    fio: string,
    phone: string,
    city: string,
    street: string,
    house: string,
    pay: string
}