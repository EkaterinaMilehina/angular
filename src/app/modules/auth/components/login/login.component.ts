import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'login-page',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  email = '';
  password = '';

  constructor(private authService: AuthService, private router: Router) {}

  submit(): void {
    this.authService.login(this.email, this.password).subscribe({
      next: (success) => {
        if (success) {
          console.log('Выполнен вход в систему');
          this.router.navigateByUrl('/courses');
        }
      },
      error: (error) => {
        console.error('Ошибка при входе:', error);
      }
    });
  }
}


