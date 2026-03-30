import { CommonModule } from '@angular/common';
import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { NavBarData, NavBarService } from '../../services/nav-bar.service';

@Component({
  selector: 'app-nav-bar-edit',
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
  templateUrl: './nav-bar-edit.html',
  styleUrl: './nav-bar-edit.scss',
})
export class NavBarEdit implements OnInit {
  logoText = signal('');
  logoSuffix = signal('');
  buttonText = signal('');
  isLoading = signal(true);

  constructor(
    private navBarService: NavBarService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit() {
    this.carregarNavbar();
  }

  carregarNavbar() {
    this.isLoading.set(true);
    this.navBarService.getNavBarData().subscribe({
      next: (data) => {
        this.logoText.set(data.logoText || '');
        this.logoSuffix.set(data.logoSuffix || '');
        this.buttonText.set(data.buttonText || '');
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error('Erro ao carregar Navbar', err);
        this.isLoading.set(false);
      }
    });
  }

  saveChanges() {
    const payload: NavBarData = {
      logoText: this.logoText(),
      logoSuffix: this.logoSuffix(),
      buttonText: this.buttonText()
    };

    this.navBarService.updateNavBarData(payload).subscribe({
      next: () => {
        this.snackBar.open('Navbar atualizada!', 'Fechar', {
          duration: 3000,
          panelClass: ['success-snackbar']
        });
      },
      error: (error) => {
        this.snackBar.open('Erro ao salvar Navbar.', 'Fechar', { duration: 3000 });
        console.error(error);
      }
    });
  }
}
