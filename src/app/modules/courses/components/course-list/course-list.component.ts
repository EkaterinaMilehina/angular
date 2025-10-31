import { Component, Input, OnChanges, OnInit, SimpleChanges, EventEmitter, Output } from '@angular/core';
import { Course } from '../../../../interfaces/course.interface';
import { CoursesService } from '../../services/courses.service';
import { ConfirmationService } from 'primeng/api';
import { Router } from '@angular/router';
import { finalize } from 'rxjs/operators';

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
    private readonly coursesService: CoursesService,
    private readonly confirmationService: ConfirmationService,
    private readonly router: Router
  ) {}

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
    this.isLoading = true;
    this.coursesService
      .getList(this.currentPage * this.pageSize, this.pageSize, this.searchQuery)
      .pipe(finalize(() => (this.isLoading = false)))
      .subscribe({
      next: (newCourses) => {
        if (this.currentPage === 0) {
          this.courses = newCourses;
        } else {
          this.courses = [...this.courses, ...newCourses];
        }
        this.hasMoreCourses = newCourses.length === this.pageSize;
      },
      error: (error) => {
        console.error('Ошибка загрузки курсов:', error);
        }
      });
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
        this.coursesService.removeCourse(courseId).subscribe({
          next: () => {
            this.courses = this.courses.filter(c => c.id !== courseId);
          },
          error: (error) => {
            console.error('Ошибка удаления:', error);
          }
        });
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
