import { IBook } from "./book.model";

export interface IGenreBooks { 
    genre: string,
    books: IBook[];
}