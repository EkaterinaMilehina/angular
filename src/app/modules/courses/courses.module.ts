import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

// PrimeNG
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { InputTextModule } from 'primeng/inputtext';
import { BreadcrumbModule } from 'primeng/breadcrumb';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ConfirmationService } from 'primeng/api';

// Components
import { CoursesComponent } from './components/pages/courses.component';
import { CourseListComponent } from './components/course-list/course-list.component';
import { CourseItemComponent } from './components/course-item/course-item.component';
import { CourseSearchComponent } from './components/course-search/course-search.component';

// Pipes/Directives
import { SharedModule } from '../shared/shared.module';

@NgModule({
  declarations: [
    CoursesComponent,
    CourseListComponent,
    CourseItemComponent,
    CourseSearchComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ButtonModule,
    CardModule,
    InputTextModule,
    BreadcrumbModule,
    SharedModule,
    ConfirmDialogModule
  ],
  exports: [CoursesComponent],
  providers: [ConfirmationService]
})
export class CoursesModule {}
