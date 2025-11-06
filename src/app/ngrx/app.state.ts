import { CoursesState } from './courses/courses.reducer';
import { AuthState } from './auth/auth.reducer';

export interface AppState {
  courses: CoursesState;
  auth: AuthState;
}


