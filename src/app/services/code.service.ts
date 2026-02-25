import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})

export class CodeService { 
    codePassword(password: string): string {
        let result = '';
        for (let i = 0; i < password.length; i++) {
            result += password.charCodeAt(i);
            if (i < password.length - 1) result += '.';
        }
        return result;
    }
}