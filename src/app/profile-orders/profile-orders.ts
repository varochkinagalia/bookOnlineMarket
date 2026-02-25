import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { ProfileOrdersService } from '../services/profile-orders.service';

@Component({
  selector: 'app-profile-orders',
  imports: [],
  templateUrl: './profile-orders.html',
  styleUrl: './profile-orders.scss',
})
export class ProfileOrders {
  private router = inject(Router);

  profileOrdersService = inject(ProfileOrdersService);

  orders = this.profileOrdersService.orders;

  getDescription(id: number) {
    this.router.navigate(['description', id]);
  }
}
