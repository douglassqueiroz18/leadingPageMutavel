import { Component, ViewChild } from '@angular/core';
import { HeroEdit } from '../hero-edit/hero-edit';
import { NavBarEdit } from '../nav-bar-edit/nav-bar-edit';
import { CarouselEdit } from '../carousel-edit/carousel-edit'; // Ajuste o nome conforme seu projeto
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-principal-edit',
  standalone: true,
  imports: [HeroEdit, NavBarEdit, CarouselEdit, MatButtonModule, MatIconModule],
  templateUrl: './principal-edit.html',
  styleUrl: './principal-edit.scss',
})
export class PrincipalEdit {
  @ViewChild(NavBarEdit) navBarChild!: NavBarEdit;
  @ViewChild(HeroEdit) heroChild!: HeroEdit;
  @ViewChild(CarouselEdit) carouselChild!: CarouselEdit;

  constructor(private snackBar: MatSnackBar) {}
  saveAll() {
    try {
      this.navBarChild.saveChanges();
      this.heroChild.saveChanges();
      this.carouselChild.saveCarousel();
      this.snackBar.open('Todas as alterações foram enviadas!', 'Sucesso', {
        duration: 3000
      });
    } catch (error) {
      console.error('Erro ao salvar tudo:', error);
    }
  }
}
