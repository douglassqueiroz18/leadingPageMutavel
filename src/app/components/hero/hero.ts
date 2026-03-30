import { Component, OnInit } from '@angular/core'; // Adicione OnInit
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { HeroData, HeroService } from '../../services/hero.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatIconModule],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class Hero implements OnInit {

  heroData: HeroData = {
    titleStart: 'Carregando...',
    highlight: '',
    titleEnd: '',
    description: ''
  };
  heroData$!: Observable<HeroData>;
  constructor(private heroService: HeroService) {}

  ngOnInit(): void {
  this.heroService.getHeroData().subscribe({
    next: (data) => {
      console.log('Dados que chegaram do servidor:', data); // <--- ADICIONE ISSO
      if (data) {
        this.heroData = data;
      }
    },
    error: (err) => console.error('Erro:', err)
  });
  this.heroData$ = this.heroService.getHeroData();
}


  scrollToFeatures() {
    const element = document.getElementById('features');
    element?.scrollIntoView({ behavior: 'smooth' });
  }
}
