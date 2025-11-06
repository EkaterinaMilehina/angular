import { createReducer, on } from '@ngrx/store';
import * as AuthActions from './auth.actions';

export interface AuthState {
  email: string | null;
  authenticated: boolean;
  loading: boolean;
  error: unknown | null;
}

const initialEmail = typeof localStorage !== 'undefined' ? localStorage.getItem('user_email') : null;
const initialAuthenticated = typeof localStorage !== 'undefined' ? !!localStorage.getItem('auth_token') : false;

export const initialState: AuthState = {
  email: initialEmail,
  authenticated: initialAuthenticated,
  loading: false,
  error: null
};

export const authReducer = createReducer(
  initialState,
  on(AuthActions.login, (state) => ({ ...state, loading: true, error: null })),
  on(AuthActions.loginSuccess, (state, { email }) => ({ ...state, loading: false, authenticated: true, email })),
  on(AuthActions.loginFailure, (state, { error }) => ({ ...state, loading: false, error })),
  on(AuthActions.logoutSuccess, () => ({ email: null, authenticated: false, loading: false, error: null }))
);


