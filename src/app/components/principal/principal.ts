import { Component } from '@angular/core';
import { Hero } from '../hero/hero';
import { NavBar } from '../nav-bar/nav-bar';
import { Carousel } from '../carousel/carousel';

@Component({
  selector: 'app-principal',
  standalone: true,
  imports: [Hero, NavBar, Carousel],
  templateUrl: './principal.html',
  styleUrl: './principal.scss',
})
export class Principal {

}
