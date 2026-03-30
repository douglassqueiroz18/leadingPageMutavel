import { Component, HostListener, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { NavBarService } from '../../services/nav-bar.service'; // Ajuste o caminho

@Component({
  selector: 'app-nav-bar',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatIconModule],
  templateUrl: './nav-bar.html',
  styleUrl: './nav-bar.scss',
})
export class NavBar implements OnInit {
  isScrolled = false;

  logoText = 'Nome';
  logoSuffix = 'Loja';
  buttonText = 'Consultor Online';

  constructor(private navBarService: NavBarService) {}

  ngOnInit() {
    this.loadNavBarData();
  }

  loadNavBarData() {
    this.navBarService.getNavBarData().subscribe({
      next: (data) => {
        this.logoText = data.logoText;
        this.logoSuffix = data.logoSuffix;
        this.buttonText = data.buttonText;
      },
      error: (err) => {
        console.error('Erro ao buscar dados da Navbar:', err);
      }
    });
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.isScrolled = window.scrollY > 50;
  }

  scrollTo(section: string) {
    const el = document.getElementById(section);
    el?.scrollIntoView({ behavior: 'smooth' });
  }
}
