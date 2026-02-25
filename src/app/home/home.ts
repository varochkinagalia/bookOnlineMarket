import { Component } from '@angular/core';
import { Hero } from '../hero/hero';
import { Main } from '../main/main';

@Component({
  selector: 'app-home',
  imports: [Hero, Main],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {

}
