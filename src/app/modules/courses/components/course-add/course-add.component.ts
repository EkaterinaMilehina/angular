import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Store } from '@ngrx/store';
import * as CoursesActions from '../../../../ngrx/courses/courses.actions';
import { Course } from '../../../../interfaces/course.interface';
import { FormBuilder, FormGroup, Validators, ValidatorFn, AbstractControl } from '@angular/forms';
import { selectCourseById } from '../../../../ngrx/courses/courses.selectors';
import { Actions, ofType } from '@ngrx/effects';
import { filter, take } from 'rxjs/operators';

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
    private fb: FormBuilder,
    private store: Store,
    private actions$: Actions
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
      this.store.dispatch(CoursesActions.loadCourseById({ id: this.editingId }));
      this.store.select(selectCourseById(this.editingId)).pipe(
        filter((course): course is Course => !!course),
        take(1)
      ).subscribe({
        next: (course) => {
          const authors = Array.isArray(course.authors)
            ? course.authors.map((a: any) => (typeof a === 'string' ? a : a?.name)).filter(Boolean)
            : [];
          this.form.patchValue({
            title: course.title,
            description: course.description,
            duration: course.duration,
            date: new Date(course.creationDate),
            authors
          });
        },
        error: () => this.router.navigateByUrl('/courses')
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
      this.store.dispatch(CoursesActions.updateCourse({ course: updated }));
      this.actions$.pipe(ofType(CoursesActions.updateCourseSuccess), take(1)).subscribe(() => this.router.navigateByUrl('/courses'));
    } else {
      const payload = {
        title,
        description,
        duration,
        creationDate: date || new Date(),
        topRated: false,
        authors
      } as Omit<Course, 'id'>;
      this.store.dispatch(CoursesActions.createCourse({ course: payload }));
      this.actions$.pipe(ofType(CoursesActions.createCourseSuccess), take(1)).subscribe(() => this.router.navigateByUrl('/courses'));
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


