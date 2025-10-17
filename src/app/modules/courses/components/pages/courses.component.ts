import { Component } from '@angular/core';

@Component({
  selector: 'app-courses',
  templateUrl: './courses.component.html',
  styleUrls: ['./courses.component.scss']
})
export class CoursesComponent  {
  searchValue = '';

  handleSearch(query?: string): void {
    this.searchValue = (query ?? '').toString();
  }

  onResetFilters(): void {
    this.searchValue = '';
  }
}
