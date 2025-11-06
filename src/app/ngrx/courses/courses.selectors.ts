import { createFeatureSelector, createSelector } from '@ngrx/store';
import { CoursesState } from './courses.reducer';

export const selectCoursesState = createFeatureSelector<CoursesState>('courses');

export const selectCourses = createSelector(selectCoursesState, s => s.list);
export const selectCoursesLoading = createSelector(selectCoursesState, s => s.loading);
export const selectCoursesHasMore = createSelector(selectCoursesState, s => s.hasMore);
export const selectCoursesError = createSelector(selectCoursesState, s => s.error);

export const selectCourseById = (id: number) =>
  createSelector(selectCourses, (list) => list.find(c => c.id === id));
