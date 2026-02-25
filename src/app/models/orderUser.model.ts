import { IBook } from "./book.model";
import { IUserInfo } from "./userInfo.model";

export interface IOrderUser { 
    email: string,
    books: IBook[],
    sum: number,
    userInfo: IUserInfo
}