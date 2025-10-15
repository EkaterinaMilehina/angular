import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { Course } from '../../../../interfaces/course.interface';

@Component({
  selector: 'app-course-item',
  templateUrl: './course-item.component.html',
  styleUrls: ['./course-item.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CourseItemComponent {
  @Input() course!: Course;
  @Output() editCourse = new EventEmitter<Course>();
  @Output() deleteCourse = new EventEmitter<number>();
  
  onEditClick(): void {
    this.editCourse.emit(this.course);
  }

  onDeleteClick(): void {
    this.deleteCourse.emit(this.course.id);
  }
}
