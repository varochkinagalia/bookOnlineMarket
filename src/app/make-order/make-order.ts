import { Component, OnInit, inject, signal } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { ToastService } from '../services/toast.service';
import { MakeOrderService } from '../services/make-order.service';
import { IBook } from '../models/book.model';
import { FormsModule } from '@angular/forms';
import { IUserInfo } from '../models/userInfo.model';

@Component({
  selector: 'app-make-order',
  imports: [FormsModule],
  templateUrl: './make-order.html',
  styleUrl: './make-order.scss',
})
export class MakeOrder implements OnInit {
  private router = inject(Router);

  private route = inject(ActivatedRoute);

  makeOrderService = inject(MakeOrderService);

  toastService = inject(ToastService);

  showToast = signal<boolean>(false);

  books = signal<IBook[]>([]);

  sum = signal<number>(0);

  fio = signal<string>('');

  phone = signal<string>('');

  city = signal<string>('');

  street = signal<string>('');

  house = signal<string>('');

  pay = signal<string>('money');

  errorMessage = signal<string | undefined>(undefined);

  ngOnInit(): void { 
    this.selected();
  }

  selected() { 
    const selectedBooks = history.state.books;
    if (selectedBooks && selectedBooks.length !== 0){
        this.books.set(selectedBooks as IBook[]);
    }
    
    const sum = history.state.sum;
    if (sum){
        this.sum.set(sum as number);
    }
  }

  getDescription(id: number) {
    this.router.navigate(['description', id]);
  }

  back() { 
    this.router.navigate(['cart']);
  }

  order() { 
    this.errorMessage.set('');
    
    this.errorMessage.set(this.makeOrderService.check(this.fio(), this.phone(), this.city(), this.street(), this.house()));
    
    if (!this.errorMessage()) {
      
      const userInfo: IUserInfo = {
        fio: this.fio(),
        phone: this.phone(),
        city: this.city(),
        street: this.street(),
        house: this.house(),
        pay: this.pay()
      };
      
      this.makeOrderService.addOrder(userInfo, this.books(), this.sum());
      this.makeOrderService.delete();
      this.router.navigate(['orders']);
    }
  }
}
