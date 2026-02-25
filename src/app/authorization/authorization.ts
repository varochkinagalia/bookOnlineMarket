import { Component, inject, signal } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { FormsModule } from '@angular/forms';
import { IUserAuthorization } from '../models/userAuthorization.model';
import { AuthorizationService } from '../services/authorization.service';
import { IUser } from '../models/user.model';

@Component({
  selector: 'app-authorization',
  imports: [FormsModule],
  templateUrl: './authorization.html',
  styleUrl: './authorization.scss',
})

export class Authorization {
  dialogRef = inject(MatDialogRef<Authorization>);

  authorizationService = inject(AuthorizationService);

  isAuthorization = signal<boolean>(false);

  email = signal<string>('');

  password = signal<string>('');

  errorMessage = signal<string | undefined>(undefined);

  close() {
    this.dialogRef.close(Authorization);
  }

  authorization(): void { 
    this.errorMessage.set('');
    
    this.errorMessage.set(this.authorizationService.check(this.email(), this.password()));
    
    if (!this.errorMessage()) { 
      const user: IUserAuthorization = {
        email: this.email(),
        password: this.authorizationService.codePassword(this.password())
      };

      this.authorizationService.authorization(user).subscribe({
        next: (data: boolean | undefined) => {
          if (data === true) {
            this.isAuthorization.set(true);

            const userNew: IUser = {
              email: this.email()
            };
            
            this.authorizationService.login(userNew);

            setTimeout(() => this.close(), 2000);
          }
          else if (data === false) {
            this.errorMessage.set('Пользователь с таким именем уже зарегистрирован');
          }
        },
        error: (err) => {
          console.error('Ошибка авторизации пользователя', err);
        }
      });
    }
  }
}
