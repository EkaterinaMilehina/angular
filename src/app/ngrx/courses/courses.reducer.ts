import { createReducer, on } from '@ngrx/store';
import { Course } from '../../interfaces/course.interface';
import * as CoursesActions from './courses.actions';

export interface CoursesState {
  list: Course[];
  loading: boolean;
  error: unknown | null;
  hasMore: boolean;
}

export const initialState: CoursesState = {
  list: [],
  loading: false,
  error: null,
  hasMore: true
};

export const coursesReducer = createReducer(
  initialState,
  on(CoursesActions.resetCourses, () => initialState),
  on(CoursesActions.loadCourses, (state) => ({ ...state, loading: true, error: null })),
  on(CoursesActions.loadCoursesSuccess, (state, { courses, append }) => ({
    ...state,
    loading: false,
    list: append ? [...state.list, ...courses] : courses,
    hasMore: courses.length > 0
  })),
  on(CoursesActions.loadCoursesFailure, (state, { error }) => ({ ...state, loading: false, error })),

  on(CoursesActions.loadCourseById, (state) => ({ ...state, loading: true, error: null })),
  on(CoursesActions.loadCourseByIdSuccess, (state, { course }) => ({
    ...state,
    loading: false,
    list: state.list.some(c => c.id === course.id)
      ? state.list.map(c => (c.id === course.id ? course : c))
      : [course, ...state.list]
  })),
  on(CoursesActions.loadCourseByIdFailure, (state, { error }) => ({ ...state, loading: false, error })),

  on(CoursesActions.createCourseSuccess, (state, { course }) => ({ ...state, list: [course, ...state.list] })),
  on(CoursesActions.updateCourseSuccess, (state, { course }) => ({
    ...state,
    list: state.list.map(c => (c.id === course.id ? course : c))
  })),
  on(CoursesActions.deleteCourseSuccess, (state, { id }) => ({
    ...state,
    list: state.list.filter(c => c.id !== id)
  }))
);
