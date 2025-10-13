import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'login-page',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  email = '';
  password = '';
  @Output() loginSubmit = new EventEmitter<string>();

  submit(): void {
    console.log({ email: this.email, password: this.password });
    this.loginSubmit.emit(this.email);
  }
}


