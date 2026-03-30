import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";

// Adicione a interface aqui para o serviço reconhecê-la
export interface Slide {
  id?: number;
  url: string | null;
  title?: string;
  arquivoLocal?: File;
}

@Injectable({
  providedIn: 'root'
})
export class CarouselService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8080/api/Carousel';

  getUploadUrl(nomeArquivo: string, contentType: string): Observable<{url: string}> {
    return this.http.get<{url: string}>(`${this.apiUrl}/upload-url`, {
      params: { nomeArquivo, contentType }
    });
  }

  uploadArquivo(url: string, arquivo: File): Observable<any> {
    return this.http.put(url, arquivo, {
      headers: {
        'Content-Type': arquivo.type,
        'x-amz-acl': 'public-read' // Essencial para bater com o seu Backend Java
      }
    });
  }

  salvarTodos(slides: Slide[]): Observable<any> {
    return this.http.post(`${this.apiUrl}/salvar-todos`, slides);
  }

  getSlides(): Observable<Slide[]> {
    return this.http.get<Slide[]>(this.apiUrl);
  }
}
