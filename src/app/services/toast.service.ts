import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})

export class ToastService { 
    showToast = signal<boolean>(false);

    toastMessage = signal<string>('');

    showMessage(message: string) {
        this.toastMessage.set(message);
        this.showToast.set(true);
        
        setTimeout(() => {
        this.showToast.set(false);
        }, 1000);
    }
}