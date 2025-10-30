import { HttpClient } from '@angular/common/http';
import { computed, Injectable, signal } from '@angular/core';
import { Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private accessToken = signal('');
  private authUrl = 'https://fakestoreapi.com/auth/';
  
  isLoggedIn = computed(() => this.accessToken() !== '');

  constructor(private http: HttpClient) {}
  
  login(username: string, password: string): Observable<string> {
     return this.http.post<string>(this.authUrl + '/login', {
      username, password
    }).pipe(tap(token => this.accessToken.update(() => token)));
  }

  logout() {
    this.accessToken.update(() => '')
    // this.accessToken.set(''); // es equivalente al de arriba
  }


}
