import { Injectable, signal, effect } from '@angular/core';
import { IUser } from '../models/user.model';

export const CURRENT_USER_STORAGE_KEY = 'currentUser';

@Injectable({ providedIn: 'root' })

export class UserService {
    private currentUser = signal<IUser | undefined>(undefined);

    get user() {
        return this.currentUser();
    }

    constructor() {
        effect(() => {
            const user = this.currentUser();

            if (user) {
                localStorage.setItem(CURRENT_USER_STORAGE_KEY, JSON.stringify(user));
            }
            else {
                localStorage.removeItem(CURRENT_USER_STORAGE_KEY);
            }
        });
    }

    public load() {
        const savedUser = localStorage.getItem(CURRENT_USER_STORAGE_KEY);

        if (savedUser) {
            const user = JSON.parse(savedUser);
            this.currentUser.set(user);
        }
    }

    public logout() {
        this.currentUser.set(undefined);
    }

    public login(user: IUser) {
        this.currentUser.set(user);
    }

    public isLogged(): boolean {
        if (this.currentUser()) return true;
        else return false;
    }
}