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
import { Course } from '../../interfaces/course.interface';
import { FilterPipe } from '../../pipes/filter.pipe';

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
  courses: Course[] = [
    { id: 1, title: 'Reprehenderit est veniam elit', creationDate: new Date(2025,10,18), duration: 210, topRated: true, description: 'Consectetur veniam non nulla in laboris minim ipsum. Dolor aliqua irure sint do irure magna tempor culpa quis.' },
    { id: 2, title: 'Мagna Excepteur aute Deserunt', creationDate: new Date(2025,9,1), duration: 140, description: 'Sunt culpa officia minim commodo eiusmod irure sunt nostrud. Mollit aliquip id occaecat officia proident.' },
    { id: 3, title: 'Мagna Excepteur aute Deserunt', creationDate: new Date(2023,2,18), duration: 140, topRated: true, description: 'Sunt culpa officia minim commodo eiusmod irure sunt nostrud. Mollit aliquip id occaecat officia proident.' },
    { id: 4, title: 'Мagna Excepteur aute Deserunt', creationDate: new Date(2025,9,1), duration: 60, topRated: true, description: 'Sunt culpa officia minim commodo eiusmod irure sunt nostrud. Mollit aliquip id occaecat officia proident.' },
  ];

  @Input() searchQuery = '';
  filteredCourses: Course[] = [];
  private readonly filterPipe = new FilterPipe();

  ngOnInit(): void {
    console.log('ngOnInit');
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
    console.log(courseId);
  }
}
