import { Component, signal, OnInit, OnDestroy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CarouselService, Slide } from '../../services/carousel.service'; // Ajuste o caminho

@Component({
  selector: 'app-carousel',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './carousel.html',
  styleUrl: './carousel.scss',
})
export class Carousel implements OnInit, OnDestroy {
  private carouselService = inject(CarouselService);

  // Iniciamos com um array vazio. O Signal será preenchido pelo banco.
  slides = signal<Slide[]>([]);
  currentIndex = signal(0);
  private timer: any;

  ngOnInit() {
    this.carregarDadosDoBanco();
  }

  carregarDadosDoBanco() {
    this.carouselService.getSlides().subscribe({
      next: (dados) => {
        if (dados && dados.length > 0) {
          this.slides.set(dados);
          this.startAutoplay();
        } else {
          console.warn("Nenhum slide encontrado no banco.");
          // Opcional: definir um slide de placeholder aqui
        }
      },
      error: (err) => console.error("Erro ao buscar slides:", err)
    });
  }

  // --- LÓGICA DE NAVEGAÇÃO ---
  next() {
    if (this.slides().length === 0) return;
    this.currentIndex.update((index) => (index + 1) % this.slides().length);
  }

  prev() {
    if (this.slides().length === 0) return;
    this.currentIndex.update((index) =>
      index === 0 ? this.slides().length - 1 : index - 1
    );
  }

  goTo(index: number) {
    this.currentIndex.set(index);
    this.resetTimer();
  }

  // --- AUTOPLAY ---
  startAutoplay() {
    this.stopAutoplay(); // Garante que não existam múltiplos timers
    this.timer = setInterval(() => this.next(), 3000);
  }

  stopAutoplay() {
    if (this.timer) clearInterval(this.timer);
  }

  private resetTimer() {
    this.stopAutoplay();
    this.startAutoplay();
  }

  ngOnDestroy() {
    this.stopAutoplay();
  }

  // --- CSS CLASSES (Lógica Circular) ---
  getSlideClasses(slideIndex: number) {
    const current = this.currentIndex();
    const total = this.slides().length;
    if (total === 0) return {};

    let offset = slideIndex - current;
    if (offset > total / 2) offset -= total;
    if (offset < -total / 2) offset += total;

    return {
      'active': offset === 0,
      'prev-slide': offset === -1,
      'next-slide': offset === 1,
      'hidden-prev': offset < -1,
      'hidden-next': offset > 1,
    };
  }
}
