import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { RouterModule, Routes } from '@angular/router';

// PrimeNG
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { InputTextModule } from 'primeng/inputtext';
import { InputTextareaModule } from 'primeng/inputtextarea';
import { InputNumberModule } from 'primeng/inputnumber';
import { AutoCompleteModule } from 'primeng/autocomplete';
import { BreadcrumbModule } from 'primeng/breadcrumb';
import { CalendarModule } from 'primeng/calendar';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ConfirmationService } from 'primeng/api';

// Components
import { CoursesComponent } from './components/pages/courses.component';
import { CourseListComponent } from './components/course-list/course-list.component';
import { CourseItemComponent } from './components/course-item/course-item.component';
import { CourseSearchComponent } from './components/course-search/course-search.component';
import { DurationInputComponent } from './components/duration-input/duration-input.component';
import { CourseAddComponent } from './components/course-add/course-add.component';
import { AuthorsFieldComponent } from './components/authors-field/authors-field.component';

// Pipes/Directives
import { SharedModule } from '../shared/shared.module';

// Route components
const routes: Routes = [
  { path: '', component: CoursesComponent },
  { path: 'new', component: CourseAddComponent },
  { path: ':id', component: CourseAddComponent },
];

@NgModule({
  declarations: [
    CoursesComponent,
    CourseListComponent,
    CourseItemComponent,
    CourseSearchComponent,
    DurationInputComponent,
    CourseAddComponent,
    AuthorsFieldComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
    RouterModule.forChild(routes),
    ButtonModule,
    CardModule,
    InputTextModule,
    InputTextareaModule,
    InputNumberModule,
    AutoCompleteModule,
    BreadcrumbModule,
    CalendarModule,
    SharedModule,
    ConfirmDialogModule
  ],
  exports: [CoursesComponent],
  providers: [ConfirmationService]
})
export class CoursesModule {}
