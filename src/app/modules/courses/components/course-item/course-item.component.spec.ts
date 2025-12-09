import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CourseItemComponent } from './course-item.component';
import { DurationPipe } from '../../../shared/pipes/duration.pipe';
import { HighlightDirective } from '../../../shared/directives/highlight.directive';
import { Course } from '../../../../interfaces/course.interface';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ButtonModule } from 'primeng/button';

describe('CourseItemComponent', () => {
  let component: CourseItemComponent;
  let fixture: ComponentFixture<CourseItemComponent>;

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
    await TestBed.configureTestingModule({
      imports: [ButtonModule],
      declarations: [
        CourseItemComponent,
        DurationPipe,
        HighlightDirective
      ],
      schemas: [NO_ERRORS_SCHEMA]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CourseItemComponent);
    component = fixture.componentInstance;
    component.course = mockCourse;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
