import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface NavBarData {
  logoText: string;
  logoSuffix: string;
  buttonText: string;
}

@Injectable({
  providedIn: 'root',
})
export class NavBarService {
  private apiUrl = 'http://localhost:8080/api/navbar';

  constructor(private http: HttpClient) {}

  getNavBarData(): Observable<NavBarData> {
    return this.http.get<NavBarData>(this.apiUrl);
  }

  updateNavBarData(data: NavBarData): Observable<any> {
    return this.http.post(this.apiUrl, data);
  }
}
