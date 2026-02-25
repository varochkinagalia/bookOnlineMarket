import { Injectable, inject } from '@angular/core';
import { RestService } from './rest.service';
import { Observable } from 'rxjs';
import { IUserAuthorization } from '../models/userAuthorization.model';
import { IUser } from '../models/user.model';
import { UserService } from './user.service';
import { ValidationService } from './validation.service';
import { CodeService } from './code.service';

@Injectable({
  providedIn: 'root'
})

export class AuthorizationService { 
  private restService = inject(RestService);

  private userService = inject(UserService);

  private codeService = inject(CodeService);

  private validationService = inject(ValidationService);

  authorization(user: IUserAuthorization): Observable<boolean | undefined> {
    return this.restService.post<IUserAuthorization, boolean>('authorization', user);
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