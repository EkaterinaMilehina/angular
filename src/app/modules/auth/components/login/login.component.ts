import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import * as AuthActions from '../../../../ngrx/auth/auth.actions';

@Component({
  selector: 'login-page',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  email = '';
  password = '';

  constructor(private store: Store) {}

  submit(): void {
    this.store.dispatch(AuthActions.login({ email: this.email, password: this.password }));
  }
}


