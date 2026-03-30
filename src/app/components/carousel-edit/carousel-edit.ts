import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { CarouselService, Slide } from '../../services/carousel.service';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { FormsModule } from '@angular/forms';
import { forkJoin, of } from 'rxjs';
import { switchMap } from 'rxjs/operators';


@Component({
  selector: 'app-carousel-edit',
  standalone: true,
  imports: [CommonModule, MatIconModule, MatButtonModule, MatSnackBarModule, FormsModule],
  templateUrl: './carousel-edit.html',
  styleUrl: './carousel-edit.scss',
})
export class CarouselEdit {
  private carouselService = inject(CarouselService);
  private snackBar = inject(MatSnackBar);

slides = signal<Slide[]>([]);

  currentIndex = signal(0);
  ngOnInit() {
    this.carregarSlides();
  }
  next() {
    this.currentIndex.update((index) => (index + 1) % this.slides().length);
  }

  prev() {
    this.currentIndex.update((index) => (index === 0 ? this.slides().length - 1 : index - 1));
  }

  onFileSelected(event: Event, index: number) {
  const input = event.target as HTMLInputElement;

  if (input.files && input.files[0]) {
    const file = input.files[0];

    const previewUrl = URL.createObjectURL(file);

    this.slides.update(current => {
      const newSlides = [...current];
      newSlides[index] = {
        ...newSlides[index],
        url: previewUrl,
        arquivoLocal: file
      };
      return newSlides;
    });
  }
}

  async saveCarousel() {
    this.showSnack('Salvando carrossel...');

    const uploadTasks = this.slides().map((slide, index) => {
      if (slide.arquivoLocal) {
        return this.carouselService.getUploadUrl(slide.arquivoLocal.name, slide.arquivoLocal.type).pipe(
          switchMap(res => {
            const urlAssinada = res.url;
            console.log('urlAssinada: ', urlAssinada);
            return this.carouselService.uploadArquivo(urlAssinada, slide.arquivoLocal!).pipe(
              switchMap(() => {
                const urlPublica = urlAssinada.split('?')[0];
                return of({ index, url: urlPublica });
              })
            );
          })
        );
      }
      return of(null); // Se não tem imagem nova, não faz nada
    });

    // Executa todos os uploads pendentes
    forkJoin(uploadTasks).subscribe({
    next: (results: (any | null)[]) => { // 'any' aqui ou crie uma interface para o resultado do upload
      this.slides.update(current => {
        const newSlides = [...current];
        results.forEach(res => {
          if (res) {
            newSlides[res.index].url = res.url;
            delete newSlides[res.index].arquivoLocal;
          }
        });
        return newSlides;
      });
      this.enviarDadosParaBackend();
    },
    error: (err: any) => this.showSnack('Erro ao processar imagens.')
  });
  }

  private enviarDadosParaBackend() {
    this.carouselService.salvarTodos(this.slides()).subscribe({
      next: () => this.showSnack('Tudo salvo com sucesso!'),
      error: () => this.showSnack('Erro ao salvar no banco.')
    });
  }

  private showSnack(message: string) {
    this.snackBar.open(message, 'Fechar', { duration: 3000 });
  }

  getSlideClasses(slideIndex: number) {
    const current = this.currentIndex();
    const total = this.slides().length;
    let offset = slideIndex - current;
    if (offset > total / 2) offset -= total;
    if (offset < -total / 2) offset += total;

    return {
      'active': offset === 0,
      'prev-slide': offset === -1,
      'next-slide': offset === 1,
      'hidden-prev': Math.abs(offset) > 1
    };
  }
  carregarSlides() {
  this.carouselService.getSlides().subscribe({
    next: (dados) => {
      if (dados && dados.length > 0) {
        this.slides.set(dados);
      } else {
        this.slides.set([
          { url: null, title: 'Slide 1' },
          { url: null, title: 'Slide 2' },
          { url: null, title: 'Slide 3' }
        ]);
      }
    },
    error: () => {
      this.slides.set([{ url: null, title: 'Slide 1' }, { url: null, title: 'Slide 2' }]);
    }
  });
}
}
