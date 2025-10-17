import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-course-search',
  templateUrl: './course-search.component.html',
  styleUrls: ['./course-search.component.scss'],
})
export class CourseSearchComponent implements OnChanges {
  @Input() query = '';
  searchQuery = '';
  @Output() search = new EventEmitter<string>();

  onSearch(): void {
    this.search.emit(this.searchQuery);
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['query']) {
      this.searchQuery = this.query ?? '';
    }
  }
}
