import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CourseAddComponent } from './course-add.component';
import { FormBuilder, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { Actions } from '@ngrx/effects';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { of } from 'rxjs';
import { Course } from '../../../../interfaces/course.interface';
import * as CoursesActions from '../../../../ngrx/courses/courses.actions';
import { CardModule } from 'primeng/card';
import { InputTextModule } from 'primeng/inputtext';
import { InputTextareaModule } from 'primeng/inputtextarea';
import { CalendarModule } from 'primeng/calendar';
import { ButtonModule } from 'primeng/button';
import { InputNumberModule } from 'primeng/inputnumber';
import { AutoCompleteModule } from 'primeng/autocomplete';
import { DurationInputComponent } from '../duration-input/duration-input.component';
import { AuthorsFieldComponent } from '../authors-field/authors-field.component';
import { DurationPipe } from '../../../shared/pipes/duration.pipe';
import { NO_ERRORS_SCHEMA } from '@angular/core';

describe('CourseAddComponent (Integration)', () => {
  let component: CourseAddComponent;
  let fixture: ComponentFixture<CourseAddComponent>;
  let store: jasmine.SpyObj<Store>;
  let router: jasmine.SpyObj<Router>;
  let actions$: jasmine.SpyObj<Actions>;
  let activatedRoute: any;

  const mockCourse: Course = {
    id: 1,
    title: 'Test Course',
    description: 'Test Description',
    duration: 120,
    creationDate: new Date('2024-01-01'),
    topRated: false,
    authors: ['Author 1', 'Author 2']
  };

  beforeEach(async () => {
    const storeSpy = jasmine.createSpyObj('Store', ['select', 'dispatch']);
    const routerSpy = jasmine.createSpyObj('Router', ['navigateByUrl']);
    const actionsSpy = jasmine.createSpyObj('Actions', ['pipe']);

    activatedRoute = {
      snapshot: {
        paramMap: {
          get: jasmine.createSpy('get').and.returnValue(null)
        }
      }
    };

    storeSpy.select.and.returnValue(of(null));
    actionsSpy.pipe.and.returnValue(of({}));

    await TestBed.configureTestingModule({
      declarations: [
        CourseAddComponent,
        DurationInputComponent,
        AuthorsFieldComponent,
        DurationPipe
      ],
      imports: [
        CommonModule,
        ReactiveFormsModule,
        FormsModule,
        HttpClientTestingModule,
        CardModule,
        InputTextModule,
        InputTextareaModule,
        CalendarModule,
        ButtonModule,
        InputNumberModule,
        AutoCompleteModule
      ],
      providers: [
        FormBuilder,
        { provide: Store, useValue: storeSpy },
        { provide: Router, useValue: routerSpy },
        { provide: Actions, useValue: actionsSpy },
        { provide: ActivatedRoute, useValue: activatedRoute }
      ],
      schemas: [NO_ERRORS_SCHEMA]
    }).compileComponents();

    fixture = TestBed.createComponent(CourseAddComponent);
    component = fixture.componentInstance;
    store = TestBed.inject(Store) as jasmine.SpyObj<Store>;
    router = TestBed.inject(Router) as jasmine.SpyObj<Router>;
    actions$ = TestBed.inject(Actions) as jasmine.SpyObj<Actions>;
    
    component.ngOnInit();
  });

  describe('Form Initialization (Add Mode)', () => {
    it('should create the component', () => {
      expect(component).toBeTruthy();
    });

    it('should initialize form with empty values', () => {
      expect(component.form).toBeDefined();
      expect(component.form.get('title')?.value).toBe('');
      expect(component.form.get('description')?.value).toBe('');
      expect(component.form.get('duration')?.value).toBe(0);
      expect(component.form.get('date')?.value).toBeNull();
      expect(component.form.get('authors')?.value).toEqual([]);
    });

    it('should render all form fields', () => {
      expect(component.form.get('title')).toBeTruthy();
      expect(component.form.get('description')).toBeTruthy();
      expect(component.form.get('duration')).toBeTruthy();
      expect(component.form.get('date')).toBeTruthy();
      expect(component.form.get('authors')).toBeTruthy();
    });

    it('should render "Добавление курса" title in add mode', () => {
      expect(component.isEdit).toBe(false);
    });

    it('should have form invalid initially', () => {
      expect(component.form.invalid).toBe(true);
    });
  });

  describe('Form Initialization (Edit Mode)', () => {
    beforeEach(() => {
      activatedRoute.snapshot.paramMap.get.and.returnValue('1');
      store.select.and.returnValue(of(mockCourse));
      component.ngOnInit();
    });

    it('should be in edit mode when id is provided', () => {
      expect(component.isEdit).toBe(true);
    });

    it('should dispatch loadCourseById action', () => {
      expect(store.dispatch).toHaveBeenCalledWith(
        CoursesActions.loadCourseById({ id: 1 })
      );
    });

    it('should patch form with course values when course is loaded', (done) => {
      store.select.and.returnValue(of(mockCourse));
      component.ngOnInit();
      
      setTimeout(() => {
        expect(component.form.get('title')?.value).toBe(mockCourse.title);
        expect(component.form.get('description')?.value).toBe(mockCourse.description);
        expect(component.form.get('duration')?.value).toBe(mockCourse.duration);
        expect(component.form.get('authors')?.value).toEqual(mockCourse.authors);
        done();
      }, 100);
    });
  });

  describe('Form Validation', () => {

    it('should mark form as invalid when required fields are empty', () => {
      expect(component.form.invalid).toBe(true);
    });

    it('should validate title field', () => {
      const titleControl = component.form.get('title');
      expect(titleControl?.hasError('required')).toBe(true);
      
      titleControl?.setValue('Test Title');
      expect(titleControl?.hasError('required')).toBe(false);
    });

    it('should validate description field', () => {
      const descriptionControl = component.form.get('description');
      expect(descriptionControl?.hasError('required')).toBe(true);
      
      descriptionControl?.setValue('Test Description');
      expect(descriptionControl?.hasError('required')).toBe(false);
    });

    it('should validate duration field', () => {
      const durationControl = component.form.get('duration');
      expect(durationControl?.hasError('min')).toBe(true);
      
      durationControl?.setValue(60);
      expect(durationControl?.valid).toBe(true);
    });

    it('should validate authors field', () => {
      const authorsControl = component.form.get('authors');
      expect(authorsControl?.hasError('authorsRequired')).toBe(true);
      
      authorsControl?.setValue(['Author 1']);
      expect(authorsControl?.hasError('authorsRequired')).toBe(false);
    });
  });

  describe('onCancel', () => {
    it('should navigate to /courses when cancel button is clicked', () => {
      component.onCancel();
      expect(router.navigateByUrl).toHaveBeenCalledWith('/courses');
    });
  });

  describe('onSave', () => {

    it('should not dispatch action when form is invalid', () => {
      component.onSave();
      expect(store.dispatch).not.toHaveBeenCalled();
    });

    it('should mark all fields as touched when form is invalid', () => {
      component.onSave();
      expect(component.form.get('title')?.touched).toBe(true);
      expect(component.form.get('description')?.touched).toBe(true);
    });

    it('should dispatch createCourse action when form is valid in add mode', () => {
      component.form.patchValue({
        title: 'New Course',
        description: 'New Description',
        duration: 90,
        date: new Date('2024-01-01'),
        authors: ['Author 1']
      });

      actions$.pipe.and.returnValue(of({ type: CoursesActions.createCourseSuccess.type }));
      
      component.onSave();
      
      expect(store.dispatch).toHaveBeenCalled();
      const dispatchCall = store.dispatch.calls.mostRecent().args[0];
      expect(dispatchCall.type).toBe(CoursesActions.createCourse.type);
    });

    it('should dispatch updateCourse action when form is valid in edit mode', () => {
      activatedRoute.snapshot.paramMap.get.and.returnValue('1');
      component['editingId'] = 1;
      
      component.form.patchValue({
        title: 'Updated Course',
        description: 'Updated Description',
        duration: 120,
        date: new Date('2024-01-01'),
        authors: ['Author 1']
      });

      actions$.pipe.and.returnValue(of({ type: CoursesActions.updateCourseSuccess.type }));
      
      component.onSave();
      
      expect(store.dispatch).toHaveBeenCalled();
      const dispatchCall = store.dispatch.calls.mostRecent().args[0];
      expect(dispatchCall.type).toBe(CoursesActions.updateCourse.type);
    });
  });

  describe('isEdit', () => {
    it('should return false in add mode', () => {
      expect(component.isEdit).toBe(false);
    });

    it('should return true in edit mode', () => {
      component['editingId'] = 1;
      expect(component.isEdit).toBe(true);
    });
  });
});

