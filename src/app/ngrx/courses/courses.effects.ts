import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import * as CoursesActions from './courses.actions';
import { CoursesService } from '../../modules/courses/services/courses.service';
import { catchError, map, mergeMap, of } from 'rxjs';

@Injectable()
export class CoursesEffects {
  load$ = createEffect(() =>
    this.actions$.pipe(
      ofType(CoursesActions.loadCourses),
      mergeMap(({ start, count, query }) =>
        this.courses.getList(start, count, query).pipe(
          map((courses) => CoursesActions.loadCoursesSuccess({ courses, append: start > 0 })),
          catchError((error) => of(CoursesActions.loadCoursesFailure({ error })))
        )
      )
    )
  );

  loadById$ = createEffect(() =>
    this.actions$.pipe(
      ofType(CoursesActions.loadCourseById),
      mergeMap(({ id }) =>
        this.courses.getById(id).pipe(
          map((course) => CoursesActions.loadCourseByIdSuccess({ course })),
          catchError((error) => of(CoursesActions.loadCourseByIdFailure({ error })))
        )
      )
    )
  );

  create$ = createEffect(() =>
    this.actions$.pipe(
      ofType(CoursesActions.createCourse),
      mergeMap(({ course }) =>
        this.courses.createCourse(course).pipe(
          map((created) => CoursesActions.createCourseSuccess({ course: created })),
          catchError((error) => of(CoursesActions.createCourseFailure({ error })))
        )
      )
    )
  );

  update$ = createEffect(() =>
    this.actions$.pipe(
      ofType(CoursesActions.updateCourse),
      mergeMap(({ course }) =>
        this.courses.updateCourse(course).pipe(
          map((updated) => CoursesActions.updateCourseSuccess({ course: updated })),
          catchError((error) => of(CoursesActions.updateCourseFailure({ error })))
        )
      )
    )
  );

  delete$ = createEffect(() =>
    this.actions$.pipe(
      ofType(CoursesActions.deleteCourse),
      mergeMap(({ id }) =>
        this.courses.removeCourse(id).pipe(
          map(() => CoursesActions.deleteCourseSuccess({ id })),
          catchError((error) => of(CoursesActions.deleteCourseFailure({ error })))
        )
      )
    )
  );

  constructor(private actions$: Actions, private courses: CoursesService) {}
}
