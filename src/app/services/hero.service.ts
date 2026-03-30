import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// Definimos uma interface para garantir que os dados sigam o padrão
export interface HeroData {
  titleStart: string;
  highlight: string;
  titleEnd: string;
  description: string;
}

@Injectable({
  providedIn: 'root',
})
export class HeroService {
  // Substitua pela URL real da sua API na Hetzner
  private apiUrl = 'http://localhost:8080/api/hero';

  constructor(private http: HttpClient) {}

  // Método para enviar os dados editados para o backend
  updateHeroData(data: HeroData): Observable<any> {
    return this.http.post(this.apiUrl, data);
  }

  // Método opcional para buscar os dados atuais ao carregar a página
  getHeroData(): Observable<HeroData> {
    return this.http.get<HeroData>(this.apiUrl);
  }
}
