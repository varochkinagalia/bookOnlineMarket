import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { EnterService } from '../services/enter.service';
import { IUser } from '../models/user.model';
import { IUserAuthorization } from '../models/userAuthorization.model';

@Component({
  selector: 'app-enter',
  imports: [FormsModule],
  templateUrl: './enter.html',
  styleUrl: './enter.scss',
})

export class Enter {
  dialogRef = inject(MatDialogRef<Enter>);

  enterService = inject(EnterService);

  isEnter = signal<boolean>(false);

  email = signal<string>('');

  password = signal<string>('');

  errorMessage = signal<string | undefined>(undefined);

  close() {
    this.dialogRef.close(Enter);
  }

  enter(): void { 
    this.errorMessage.set('');
    
    this.errorMessage.set(this.enterService.check(this.email(), this.password()));
    
    if (!this.errorMessage()) { 
      const user: IUserAuthorization = {
        email: this.email(),
        password: this.enterService.codePassword(this.password())
      };

      this.enterService.enter(user).subscribe({
        next: (data: boolean | undefined) => {
          if (data === true) {
            this.isEnter.set(true);

            const userNew: IUser = {
              email: this.email()
            };
            
            this.enterService.login(userNew);

            setTimeout(() => this.close(), 2000);
          }
          else if (data === false) {
            this.errorMessage.set('Неверно введен пароль');
          }
          else { 
            this.errorMessage.set('Пользователь с таким именем не найден');
          }
        },
        error: (err) => {
          console.error('Ошибка входа пользователя', err);
        }
      });
    }
  }
}