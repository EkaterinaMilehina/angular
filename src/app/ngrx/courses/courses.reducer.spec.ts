import { coursesReducer, initialState, CoursesState } from './courses.reducer';
import * as CoursesActions from './courses.actions';
import { Course } from '../../interfaces/course.interface';

describe('CoursesReducer', () => {
  const mockCourse: Course = {
    id: 1,
    title: 'Test Course',
    description: 'Test Description',
    duration: 120,
    creationDate: new Date('2024-01-01'),
    topRated: false,
    authors: ['Author 1']
  };

  const mockCourse2: Course = {
    id: 2,
    title: 'Test Course 2',
    description: 'Test Description 2',
    duration: 90,
    creationDate: new Date('2024-01-02'),
    topRated: true,
    authors: ['Author 2']
  };

  it('should return the initial state', () => {
    const action = {} as any;
    const state = coursesReducer(undefined, action);
    expect(state).toEqual(initialState);
  });

  describe('resetCourses', () => {
    it('should reset state to initial', () => {
      const previousState: CoursesState = {
        list: [mockCourse],
        loading: true,
        error: 'Some error',
        hasMore: false
      };
      const action = CoursesActions.resetCourses();
      const state = coursesReducer(previousState, action);
      expect(state).toEqual(initialState);
    });
  });

  describe('loadCourses', () => {
    it('should set loading to true and clear error', () => {
      const previousState: CoursesState = {
        ...initialState,
        error: 'Previous error'
      };
      const action = CoursesActions.loadCourses({ start: 0, count: 10 });
      const state = coursesReducer(previousState, action);
      expect(state.loading).toBe(true);
      expect(state.error).toBeNull();
      expect(state.list).toEqual(previousState.list);
    });
  });

  describe('loadCoursesSuccess', () => {
    it('should set loading to false and replace list when append is false', () => {
      const previousState: CoursesState = {
        ...initialState,
        loading: true,
        list: [mockCourse]
      };
      const action = CoursesActions.loadCoursesSuccess({
        courses: [mockCourse2],
        append: false
      });
      const state = coursesReducer(previousState, action);
      expect(state.loading).toBe(false);
      expect(state.list).toEqual([mockCourse2]);
      expect(state.hasMore).toBe(true);
    });

    it('should append courses when append is true', () => {
      const previousState: CoursesState = {
        ...initialState,
        loading: true,
        list: [mockCourse]
      };
      const action = CoursesActions.loadCoursesSuccess({
        courses: [mockCourse2],
        append: true
      });
      const state = coursesReducer(previousState, action);
      expect(state.loading).toBe(false);
      expect(state.list).toEqual([mockCourse, mockCourse2]);
      expect(state.hasMore).toBe(true);
    });

    it('should set hasMore to false when courses array is empty', () => {
      const previousState: CoursesState = {
        ...initialState,
        loading: true
      };
      const action = CoursesActions.loadCoursesSuccess({
        courses: [],
        append: false
      });
      const state = coursesReducer(previousState, action);
      expect(state.hasMore).toBe(false);
    });
  });

  describe('loadCoursesFailure', () => {
    it('should set loading to false and set error', () => {
      const previousState: CoursesState = {
        ...initialState,
        loading: true
      };
      const error = 'Error loading courses';
      const action = CoursesActions.loadCoursesFailure({ error });
      const state = coursesReducer(previousState, action);
      expect(state.loading).toBe(false);
      expect(state.error).toBe(error);
    });
  });

  describe('loadCourseById', () => {
    it('should set loading to true and clear error', () => {
      const previousState: CoursesState = {
        ...initialState,
        error: 'Previous error'
      };
      const action = CoursesActions.loadCourseById({ id: 1 });
      const state = coursesReducer(previousState, action);
      expect(state.loading).toBe(true);
      expect(state.error).toBeNull();
    });
  });

  describe('loadCourseByIdSuccess', () => {
    it('should update existing course in list', () => {
      const updatedCourse: Course = { ...mockCourse, title: 'Updated Title' };
      const previousState: CoursesState = {
        ...initialState,
        loading: true,
        list: [mockCourse]
      };
      const action = CoursesActions.loadCourseByIdSuccess({ course: updatedCourse });
      const state = coursesReducer(previousState, action);
      expect(state.loading).toBe(false);
      expect(state.list).toEqual([updatedCourse]);
    });

    it('should add new course to list if not exists', () => {
      const previousState: CoursesState = {
        ...initialState,
        loading: true,
        list: [mockCourse]
      };
      const action = CoursesActions.loadCourseByIdSuccess({ course: mockCourse2 });
      const state = coursesReducer(previousState, action);
      expect(state.loading).toBe(false);
      expect(state.list).toEqual([mockCourse2, mockCourse]);
    });
  });

  describe('createCourseSuccess', () => {
    it('should add new course to the beginning of list', () => {
      const previousState: CoursesState = {
        ...initialState,
        list: [mockCourse]
      };
      const action = CoursesActions.createCourseSuccess({ course: mockCourse2 });
      const state = coursesReducer(previousState, action);
      expect(state.list).toEqual([mockCourse2, mockCourse]);
    });
  });

  describe('updateCourseSuccess', () => {
    it('should update existing course in list', () => {
      const updatedCourse: Course = { ...mockCourse, title: 'Updated Title' };
      const previousState: CoursesState = {
        ...initialState,
        list: [mockCourse, mockCourse2]
      };
      const action = CoursesActions.updateCourseSuccess({ course: updatedCourse });
      const state = coursesReducer(previousState, action);
      expect(state.list).toEqual([updatedCourse, mockCourse2]);
    });

    it('should not change list if course not found', () => {
      const updatedCourse: Course = { ...mockCourse, id: 999 };
      const previousState: CoursesState = {
        ...initialState,
        list: [mockCourse, mockCourse2]
      };
      const action = CoursesActions.updateCourseSuccess({ course: updatedCourse });
      const state = coursesReducer(previousState, action);
      expect(state.list).toEqual([mockCourse, mockCourse2]);
    });
  });

  describe('deleteCourseSuccess', () => {
    it('should remove course from list', () => {
      const previousState: CoursesState = {
        ...initialState,
        list: [mockCourse, mockCourse2]
      };
      const action = CoursesActions.deleteCourseSuccess({ id: 1 });
      const state = coursesReducer(previousState, action);
      expect(state.list).toEqual([mockCourse2]);
    });

    it('should not change list if course not found', () => {
      const previousState: CoursesState = {
        ...initialState,
        list: [mockCourse, mockCourse2]
      };
      const action = CoursesActions.deleteCourseSuccess({ id: 999 });
      const state = coursesReducer(previousState, action);
      expect(state.list).toEqual([mockCourse, mockCourse2]);
    });
  });
});

