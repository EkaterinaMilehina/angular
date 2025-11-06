import { Component, Input, OnChanges, OnInit, SimpleChanges, EventEmitter, Output } from '@angular/core';
import { Course } from '../../../../interfaces/course.interface';
import { ConfirmationService } from 'primeng/api';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import * as CoursesActions from '../../../../ngrx/courses/courses.actions';
import { selectCourses, selectCoursesHasMore, selectCoursesLoading } from '../../../../ngrx/courses/courses.selectors';
import { AppState } from '../../../../ngrx/app.state';

@Component({
  selector: 'app-course-list',
  templateUrl: './course-list.component.html',
  styleUrls: ['./course-list.component.scss'],
})
export class CourseListComponent implements OnInit, OnChanges {
  courses: Course[] = [];
  @Input() searchQuery = '';
  @Output() reset = new EventEmitter<void>();
  
  private currentPage = 0;
  private readonly pageSize = 10;
  private hasMoreCourses = true;
  private currentSearchQuery = '';
  isLoading = false;

  constructor(
    private readonly confirmationService: ConfirmationService,
    private readonly router: Router,
    private readonly store: Store<AppState>
  ) {
    this.store.select(selectCourses).subscribe(list => (this.courses = list));
    this.store.select(selectCoursesLoading).subscribe(v => (this.isLoading = v));
    this.store.select(selectCoursesHasMore).subscribe(v => (this.hasMoreCourses = v));
  }

  ngOnInit(): void {
    this.loadCourses();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if ('searchQuery' in changes) {
      this.handleSearchChange();
    }
  }

  private handleSearchChange(): void {
    if (this.currentSearchQuery !== this.searchQuery) {
      this.currentSearchQuery = this.searchQuery;
      this.currentPage = 0;
      this.courses = [];
      this.loadCourses();
    }
  }

  private loadCourses(): void {
    this.store.dispatch(CoursesActions.loadCourses({ start: this.currentPage * this.pageSize, count: this.pageSize, query: this.searchQuery }));
  }

  onEdit(course: Course): void {
    this.router.navigate(['/courses', course.id]);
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
        this.store.dispatch(CoursesActions.deleteCourse({ id: courseId }));
      }
    });
  }

  onLoadMore(): void {
    if (this.hasMoreCourses) {
      this.currentPage++;
      this.loadCourses();
    }
  }

  onReset(): void {
    this.currentPage = 0;
    this.currentSearchQuery = '';
    this.courses = [];
    this.loadCourses();
    this.reset.emit();
  }

  get canLoadMore(): boolean {
    return this.hasMoreCourses;
  }
}
