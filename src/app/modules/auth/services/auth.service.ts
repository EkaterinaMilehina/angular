import { Injectable } from '@angular/core';

interface StoredUser {
  login: string;
  token: string;
}

const LS_USER_KEY = 'app_user';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  login(login: string): void {
    const payload: StoredUser = { login, token: this.generateToken() };
    localStorage.setItem(LS_USER_KEY, JSON.stringify(payload));
  }

  logout(): void {
    const user = this.getUserInfo();
    localStorage.removeItem(LS_USER_KEY);
    if (user) {
      console.log(`Выход ${user}`);
    }
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem(LS_USER_KEY);
  }

  getUserInfo(): string | null {
    const raw = localStorage.getItem(LS_USER_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw) as StoredUser;
    return data.login ?? null;
  }

  private generateToken(): string {
    return Math.random().toString(36).slice(2) + Date.now().toString(36);
  }
}
