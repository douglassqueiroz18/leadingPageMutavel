import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar'; // Para dar feedback visual
import { HeroData, HeroService } from '../../services/hero.service';

@Component({
  selector: 'app-hero-edit',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatSnackBarModule
  ],
  templateUrl: './hero-edit.html',
  styleUrl: './hero-edit.scss',
})
export class HeroEdit implements OnInit {
  private heroService = inject(HeroService);
  private snackBar = inject(MatSnackBar);

  heroTitleStart = signal('');
  heroTitleHighlight = signal('');
  heroTitleEnd = signal('');
  heroDescription = signal('');
  isLoading = signal(true);

  ngOnInit() {
  this.carregarDados();
  }

  saveChanges() {
    const payload: HeroData = {
      titleStart: this.heroTitleStart(),
      highlight: this.heroTitleHighlight(),
      titleEnd: this.heroTitleEnd(),
      description: this.heroDescription()
    };

    this.heroService.updateHeroData(payload).subscribe({
      next: (response) => {
        this.snackBar.open('Conteúdo atualizado com sucesso!', 'Fechar', {
          duration: 3000,
          panelClass: ['success-snackbar']
        });
      },
      error: (error) => {
        this.snackBar.open('Erro ao salvar no servidor.', 'Fechar', {
          duration: 3000
        });
        console.error('Erro na VPS:', error);
      }
    });
  }
  carregarDados() {
    this.isLoading.set(true);
    this.heroService.getHeroData().subscribe({
      next: (data) => {
        // Usamos .set() para atualizar sinais com segurança
        this.heroTitleStart.set(data.titleStart || '');
        this.heroTitleHighlight.set(data.highlight || '');
        this.heroTitleEnd.set(data.titleEnd || '');
        this.heroDescription.set(data.description || '');
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error('Erro ao carregar dados', err);
        this.isLoading.set(false);
        this.snackBar.open('Erro ao buscar dados.', 'Fechar', { duration: 3000 });
      }
    });
  }
}
