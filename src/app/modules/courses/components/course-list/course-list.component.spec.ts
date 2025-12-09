import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CourseListComponent } from './course-list.component';
import { Store } from '@ngrx/store';
import { Router } from '@angular/router';
import { ConfirmationService } from 'primeng/api';
import { of, Subject } from 'rxjs';
import { Course } from '../../../../interfaces/course.interface';
import * as CoursesActions from '../../../../ngrx/courses/courses.actions';

describe('CourseListComponent (Isolated)', () => {
  let component: CourseListComponent;
  let store: jasmine.SpyObj<Store>;
  let router: jasmine.SpyObj<Router>;
  let confirmationService: jasmine.SpyObj<ConfirmationService>;

  const mockCourse: Course = {
    id: 1,
    title: 'Test Course',
    description: 'Test Description',
    duration: 120,
    creationDate: new Date('2024-01-01'),
    topRated: false,
    authors: ['Author 1']
  };

  beforeEach(() => {
    const storeSpy = jasmine.createSpyObj('Store', ['select', 'dispatch']);
    const routerSpy = jasmine.createSpyObj('Router', ['navigate']);
    const confirmationServiceSpy = jasmine.createSpyObj('ConfirmationService', ['confirm']);

    storeSpy.select.and.callFake((selector: any) => {
      if (selector.toString().includes('selectCourses')) {
        return of([mockCourse]);
      }
      if (selector.toString().includes('selectCoursesLoading')) {
        return of(false);
      }
      if (selector.toString().includes('selectCoursesHasMore')) {
        return of(true);
      }
      return of([]);
    });

    TestBed.configureTestingModule({
      declarations: [CourseListComponent],
      providers: [
        { provide: Store, useValue: storeSpy },
        { provide: Router, useValue: routerSpy },
        { provide: ConfirmationService, useValue: confirmationServiceSpy }
      ]
    });

    store = storeSpy;
    router = routerSpy;
    confirmationService = confirmationServiceSpy;

    component = new CourseListComponent(
      confirmationServiceSpy,
      routerSpy,
      storeSpy
    );
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('ngOnInit', () => {
    it('should load courses on init', () => {
      spyOn(component as any, 'loadCourses');
      component.ngOnInit();
      expect((component as any).loadCourses).toHaveBeenCalled();
    });
  });

  describe('ngOnChanges', () => {
    it('should handle search query change', () => {
      spyOn(component as any, 'handleSearchChange');
      component.ngOnChanges({
        searchQuery: {
          currentValue: 'test',
          previousValue: '',
          firstChange: false,
          isFirstChange: () => false
        }
      });
      expect((component as any).handleSearchChange).toHaveBeenCalled();
    });

    it('should not handle change if searchQuery not changed', () => {
      spyOn(component as any, 'handleSearchChange');
      component.ngOnChanges({
        otherProperty: {
          currentValue: 'value',
          previousValue: 'old',
          firstChange: false,
          isFirstChange: () => false
        }
      });
      expect((component as any).handleSearchChange).not.toHaveBeenCalled();
    });
  });

  describe('onEdit', () => {
    it('should navigate to course edit page', () => {
      component.onEdit(mockCourse);
      expect(router.navigate).toHaveBeenCalledWith(['/courses', mockCourse.id]);
    });
  });

  describe('onDelete', () => {
    it('should show confirmation dialog and dispatch delete action on accept', () => {
      component.courses = [mockCourse];
      confirmationService.confirm.and.callFake((options: any) => {
        if (options.accept) {
          options.accept();
        }
        return confirmationService;
      });

      component.onDelete(1);
      
      expect(confirmationService.confirm).toHaveBeenCalled();
      expect(store.dispatch).toHaveBeenCalledWith(
        CoursesActions.deleteCourse({ id: 1 })
      );
    });
  });

  describe('onLoadMore', () => {
    it('should increment page and load more courses if hasMore is true', () => {
      (component as any).hasMoreCourses = true;
      (component as any).currentPage = 0;
      spyOn(component as any, 'loadCourses');
      
      component.onLoadMore();
      
      expect((component as any).currentPage).toBe(1);
      expect((component as any).loadCourses).toHaveBeenCalled();
    });

    it('should not load more if hasMore is false', () => {
      (component as any).hasMoreCourses = false;
      spyOn(component as any, 'loadCourses');
      
      component.onLoadMore();
      
      expect((component as any).loadCourses).not.toHaveBeenCalled();
    });
  });

  describe('onReset', () => {
    it('should reset pagination and emit reset event', () => {
      spyOn(component.reset, 'emit');
      spyOn(component as any, 'loadCourses');
      (component as any).currentPage = 5;
      (component as any).currentSearchQuery = 'test';
      component.courses = [mockCourse];
      
      component.onReset();
      
      expect((component as any).currentPage).toBe(0);
      expect((component as any).currentSearchQuery).toBe('');
      expect(component.courses).toEqual([]);
      expect((component as any).loadCourses).toHaveBeenCalled();
      expect(component.reset.emit).toHaveBeenCalled();
    });
  });

  describe('canLoadMore', () => {
    it('should return true when hasMoreCourses is true', () => {
      (component as any).hasMoreCourses = true;
      expect(component.canLoadMore).toBe(true);
    });

    it('should return false when hasMoreCourses is false', () => {
      (component as any).hasMoreCourses = false;
      expect(component.canLoadMore).toBe(false);
    });
  });
});
