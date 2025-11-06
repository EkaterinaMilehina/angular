import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CoursesService } from '../../services/courses.service';
import { Course } from '../../../../interfaces/course.interface';
import { FormBuilder, FormGroup, Validators, ValidatorFn, AbstractControl } from '@angular/forms';

@Component({
  selector: 'course-add',
  templateUrl: './course-add.component.html',
  styleUrls: ['./course-add.component.scss']
})
export class CourseAddComponent implements OnInit {
  form!: FormGroup;
  private editingId?: number;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private courses: CoursesService,
    private fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      title: ['', [Validators.required, Validators.maxLength(50)]],
      description: ['', [Validators.required, Validators.maxLength(500)]],
      duration: [0, [Validators.required, Validators.min(1)]],
      date: [null, [Validators.required]],
      authors: [[], [this.authorsRequiredValidator()]]
    });

    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.editingId = Number(id);
      this.courses.getById(this.editingId).subscribe({
        next: (course) => {
          this.form.patchValue({
            title: course.title,
            description: course.description,
            duration: course.duration,
            date: new Date(course.creationDate),
            authors: course.authors ?? []
          });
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
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { title, description, duration, date, authors } = this.form.value;

    if (this.editingId) {
      const updated: Course = {
        id: this.editingId,
        title,
        description,
        duration,
        creationDate: date || new Date(),
        topRated: false,
        authors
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
        title,
        description,
        duration,
        creationDate: date || new Date(),
        topRated: false,
        authors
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

  private authorsRequiredValidator(): ValidatorFn {
    return (control: AbstractControl) => {
      const value = control.value as unknown;
      const valid = Array.isArray(value) && value.length > 0;
      return valid ? null : { authorsRequired: true };
    };
  }
}


