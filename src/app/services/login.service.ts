import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { defaults } from '../config';

@Injectable({
  providedIn: 'root'
})
export class LoginService {
  
  private apiUrl = defaults.apiURL + '/users/authenticate';
  private tokenKey = 'access_token';
  private clientId : string = '12345';
  isLoggedIn = signal<boolean>(this.hasToken());

  public hasToken(): boolean {
    let x = !!localStorage.getItem(this.tokenKey);
    return x
  }
  
  constructor(private http: HttpClient) {}

  login(formData: FormData): Observable<any> {
      
      localStorage.setItem('clientid',this.clientId);
      const body = {
        client_id: this.clientId,
        username: formData.get('email'),
        password: formData.get('password')
      };
    return this.http.post<any>(`${this.apiUrl}`, body, {
      headers: { 'Content-Type': 'application/json' }
    });

  }
  
}
