import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import * as AuthActions from './auth.actions';
import { AuthService } from '../../modules/auth/services/auth.service';
import { Router } from '@angular/router';
import { catchError, map, mergeMap, of, tap } from 'rxjs';

@Injectable()
export class AuthEffects {
  login$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.login),
      mergeMap(({ email, password }) =>
        this.auth.login(email, password).pipe(
          map((ok) => (ok ? AuthActions.loginSuccess({ email }) : AuthActions.loginFailure({ error: 'Invalid credentials' }))),
          catchError((error) => of(AuthActions.loginFailure({ error })))
        )
      )
    )
  );

  loginNavigate$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(AuthActions.loginSuccess),
        tap(() => this.router.navigateByUrl('/courses'))
      ),
    { dispatch: false }
  );

  logout$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(AuthActions.logout),
        tap(() => this.auth.logout()),
        tap(() => this.router.navigateByUrl('/login'))
      ),
    { dispatch: false }
  );

  constructor(private actions$: Actions, private auth: AuthService, private router: Router) {}
}


