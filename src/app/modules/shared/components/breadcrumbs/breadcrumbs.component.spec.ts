import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { ActivatedRoute, Router, NavigationEnd } from '@angular/router';
import { BreadcrumbsComponent } from './breadcrumbs.component';
import { BreadcrumbModule } from 'primeng/breadcrumb';
import { CoursesService } from '../../../courses/services/courses.service';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { of, Subject } from 'rxjs';
import { Course } from '../../../../interfaces/course.interface';

describe('BreadcrumbsComponent', () => {
  let component: BreadcrumbsComponent;
  let fixture: ComponentFixture<BreadcrumbsComponent>;
  let coursesServiceSpy: jasmine.SpyObj<CoursesService>;
  let routerEventsSubject: Subject<any>;

  const mockCourse: Course = {
    id: 1,
    title: 'Test Course',
    description: 'Test Description',
    duration: 120,
    creationDate: new Date('2024-01-01'),
    topRated: false,
    authors: ['Author 1']
  };

  beforeEach(async () => {
    routerEventsSubject = new Subject();
    coursesServiceSpy = jasmine.createSpyObj('CoursesService', ['getById']);
    coursesServiceSpy.getById.and.returnValue(of(mockCourse));

    await TestBed.configureTestingModule({
      imports: [
        RouterTestingModule,
        HttpClientTestingModule,
        BreadcrumbModule
      ],
      declarations: [ BreadcrumbsComponent ],
      providers: [
        { provide: CoursesService, useValue: coursesServiceSpy }
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BreadcrumbsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
