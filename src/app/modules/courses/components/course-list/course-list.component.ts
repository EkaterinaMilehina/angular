import {
  AfterContentChecked,
  AfterContentInit,
  AfterViewChecked,
  AfterViewInit,
  Component,
  DoCheck,
  Input,
  OnChanges,
  OnDestroy,
  OnInit,
  SimpleChanges,
} from '@angular/core';
import { Course } from '../../../../interfaces/course.interface';
import { FilterPipe } from '../../../shared/pipes/filter.pipe';
import { CoursesService } from '../../services/courses.service';
import { ConfirmationService } from 'primeng/api';

@Component({
  selector: 'app-course-list',
  templateUrl: './course-list.component.html',
  styleUrls: ['./course-list.component.scss'],
})
export class CourseListComponent
  implements
    OnChanges,
    OnInit,
    DoCheck,
    AfterContentInit,
    AfterContentChecked,
    AfterViewInit,
    AfterViewChecked,
    OnDestroy
{
  courses: Course[] = [];

  @Input() searchQuery = '';
  filteredCourses: Course[] = [];
  private readonly filterPipe = new FilterPipe();
  constructor(
    private readonly coursesService: CoursesService,
    private readonly confirmationService: ConfirmationService
  ) {}

  ngOnInit(): void {
    console.log('ngOnInit');
    this.courses = this.coursesService.getList();
    this.applyFilter();
  }

  ngOnChanges(changes: SimpleChanges): void {
    console.log('ngOnChanges', changes);
    if ('searchQuery' in changes) {
      this.applyFilter();
    }
  }

  private applyFilter(): void {
    const q = (this.searchQuery ?? '').trim();
    this.filteredCourses = q ? this.filterPipe.transform(this.courses, q, 'title') : [...this.courses];
  }

  ngDoCheck(): void {
    console.log('ngDoCheck');
  }
  ngAfterContentInit(): void {
    console.log('ngAfterContentInit');
  }
  ngAfterContentChecked(): void {
    console.log('ngAfterContentChecked');
  }
  ngAfterViewInit(): void {
    console.log('ngAfterViewInit');
  }
  ngAfterViewChecked(): void {
    console.log('ngAfterViewChecked');
  }
  ngOnDestroy(): void {
    console.log('ngOnDestroy');
  }

  onEdit(course: Course): void {
    console.log(course);
  }

  onDelete(courseId: number): void {
    const course = this.courses.find(c => c.id === courseId);
    this.confirmationService.confirm({
      message: `Вы уверены, что хотите удалить курс ${course?.title}?`,
      header: 'Удалить курс?',
      icon: '',
      acceptLabel: 'Удалить',
      rejectLabel: 'Отмена',
      rejectButtonStyleClass: 'p-button-text',
      acceptButtonStyleClass: 'p-button-danger',
      accept: () => {
        const removed = this.coursesService.removeCourse(courseId);
        if (removed) {
          this.courses = this.coursesService.getList();
          this.applyFilter();
        }
      }
    });
  }
}
