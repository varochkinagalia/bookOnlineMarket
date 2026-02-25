import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})

export class ValidationService { 
    private checkEmail(email: string): boolean { 
        let emailCheck = false;
        if (email.length != 0) { emailCheck = true; }
        return emailCheck;
    }

    private checkPassword(password: string): boolean { 
        let passwordCheck = false;
        const patternPassword = /^(?=.*[a-zA-Zа-яА-ЯЁё])(?=.*\d).{8,14}$/;
        passwordCheck = patternPassword.test(password);
        return passwordCheck;
    }

    check(email: string, password: string): string {
        let result = '';
        const checkEmail = this.checkEmail(email);
        const checkPassword = this.checkPassword(password);

        if (!checkEmail && !checkPassword) {
            result = 'Почта не задана. Неверно задан пароль: длина должна быть от 8 до 14 символов, состоит из букв и цифр';
        }
        else if (!checkEmail) {
            result = 'Почта не задана.';
        }
        else if (!checkPassword) {
            result = 'Неверно задан пароль: длина должна быть от 8 до 14 символов, состоит из букв и цифр';
        }

        return result;
    }
}