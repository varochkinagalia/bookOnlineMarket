import { Injectable, inject } from '@angular/core';
import { RestService } from './rest.service';
import { Observable } from 'rxjs';
import { IUser } from '../models/user.model';
import { UserService } from './user.service';
import { ValidationService } from './validation.service';
import { CodeService } from './code.service';

@Injectable({
  providedIn: 'root'
})

export class EnterService { 
  private restService = inject(RestService);

  private userService = inject(UserService);

  private codeService = inject(CodeService);

  private validationService = inject(ValidationService);

  enter(user: IUser): Observable<boolean | undefined> {
    return this.restService.post<IUser, boolean>('enter', user);
  }

  login(user: IUser) {
    this.userService.login(user);
  }

  codePassword(password: string): string { 
    return this.codeService.codePassword(password);
  }

  check(email: string, password: string) : string {
    return this.validationService.check(email, password);
  }
}