import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

interface User {
  id: number;
  fakeToken: string;
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

const LS_TOKEN_KEY = 'auth_token';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly apiUrl = 'http://localhost:3000';

  constructor(private http: HttpClient) {}

  login(email: string, password: string): Observable<boolean> {
    return new Observable<boolean>((subscriber) => {
      this.http.get<User[]>(`${this.apiUrl}/users`).subscribe({
        next: (users) => {
          const user = users.find(u => u.email === email && u.password === password);
          if (user) {
            localStorage.setItem(LS_TOKEN_KEY, user.fakeToken);
            localStorage.setItem('user_email', user.email);
            subscriber.next(true);
          } else {
            subscriber.next(false);
          }
          subscriber.complete();
        },
        error: () => {
          subscriber.next(false);
          subscriber.complete();
        }
      });
    });
  }

  logout(): void {
    const user = this.getUserInfo();
    localStorage.removeItem(LS_TOKEN_KEY);
    localStorage.removeItem('user_email');
    if (user) {
      console.log(`Выход ${user}`);
    }
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem(LS_TOKEN_KEY);
  }

  getUserInfo(): string | null {
    const token = localStorage.getItem(LS_TOKEN_KEY);
    if (!token) return null;
    return localStorage.getItem('user_email');
  }

}
