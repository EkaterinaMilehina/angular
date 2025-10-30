import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CoursesService } from '../../services/courses.service';
import { Course } from '../../../../interfaces/course.interface';

@Component({
  selector: 'course-add',
  templateUrl: './course-add.component.html',
  styleUrls: ['./course-add.component.scss']
})
export class CourseAddComponent implements OnInit {
  title = '';
  description = '';
  duration = 0;
  date: Date | null = null;
  private editingId?: number;

  constructor(private route: ActivatedRoute, private router: Router, private courses: CoursesService) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.editingId = Number(id);
      this.courses.getById(this.editingId).subscribe({
        next: (course) => {
          this.title = course.title;
          this.description = course.description;
          this.duration = course.duration;
          this.date = new Date(course.creationDate);
        },
        error: (error) => {
          console.error('Ошибка загрузки курса:', error);
          this.router.navigateByUrl('/courses');
        }
      });
    }
  }

  get isEdit(): boolean {
    return !!this.editingId;
  }

  onCancel(): void {
    this.router.navigateByUrl('/courses');
  }

  onSave(): void {
    if (this.editingId) {
      const updated: Course = {
        id: this.editingId,
        title: this.title,
        description: this.description,
        duration: this.duration,
        creationDate: this.date || new Date(),
        topRated: false
      };
      this.courses.updateCourse(updated).subscribe({
        next: () => {
          this.router.navigateByUrl('/courses');
        },
        error: (error) => {
          console.error('Ошибка обновления:', error);
        }
      });
    } else {
      this.courses.createCourse({
        title: this.title,
        description: this.description,
        duration: this.duration,
        creationDate: this.date || new Date(),
        topRated: false
      }).subscribe({
        next: () => {
          this.router.navigateByUrl('/courses');
        },
        error: (error) => {
          console.error('Ошибка при создании:', error);
        }
      });
    }
  }
}


