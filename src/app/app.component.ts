import { Component } from '@angular/core';
import { AuthService } from './modules/auth/services/auth.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  constructor(public auth: AuthService) {}

  handleLogin(login: string): void {
    this.auth.login(login);
    if (this.auth.isAuthenticated()) {
      console.log('Выполнен вход в систему');
    }
  }
}
