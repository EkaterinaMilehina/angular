import { createAction, props } from '@ngrx/store';
import { Course } from '../../interfaces/course.interface';

export const loadCourses = createAction(
  '[Courses] Load',
  props<{ start: number; count: number; query?: string }>()
);

export const loadCoursesSuccess = createAction(
  '[Courses] Load Success',
  props<{ courses: Course[]; append: boolean }>()
);

export const loadCoursesFailure = createAction(
  '[Courses] Load Failure',
  props<{ error: unknown }>()
);

export const loadCourseById = createAction(
  '[Courses] Load By Id',
  props<{ id: number }>()
);

export const loadCourseByIdSuccess = createAction(
  '[Courses] Load By Id Success',
  props<{ course: Course }>()
);

export const loadCourseByIdFailure = createAction(
  '[Courses] Load By Id Failure',
  props<{ error: unknown }>()
);

export const createCourse = createAction(
  '[Courses] Create',
  props<{ course: Omit<Course, 'id'> }>()
);
export const createCourseSuccess = createAction(
  '[Courses] Create Success',
  props<{ course: Course }>()
);
export const createCourseFailure = createAction(
  '[Courses] Create Failure',
  props<{ error: unknown }>()
);

export const updateCourse = createAction(
  '[Courses] Update',
  props<{ course: Course }>()
);
export const updateCourseSuccess = createAction(
  '[Courses] Update Success',
  props<{ course: Course }>()
);
export const updateCourseFailure = createAction(
  '[Courses] Update Failure',
  props<{ error: unknown }>()
);

export const deleteCourse = createAction(
  '[Courses] Delete',
  props<{ id: number }>()
);
export const deleteCourseSuccess = createAction(
  '[Courses] Delete Success',
  props<{ id: number }>()
);
export const deleteCourseFailure = createAction(
  '[Courses] Delete Failure',
  props<{ error: unknown }>()
);

export const resetCourses = createAction('[Courses] Reset');
