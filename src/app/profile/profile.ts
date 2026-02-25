import { Component } from '@angular/core';
import { ProfileUser } from '../profile-user/profile-user';
import { ProfileLike } from '../profile-like/profile-like';
import { ProfileCart } from '../profile-cart/profile-cart';
import { ProfileOrders } from '../profile-orders/profile-orders';
import { ProfileEnter } from '../profile-enter/profile-enter';

@Component({
  selector: 'app-profile',
  imports: [ProfileUser, ProfileLike, ProfileCart, ProfileOrders, ProfileEnter],
  templateUrl: './profile.html',
  styleUrl: './profile.scss',
})
export class Profile {
}

