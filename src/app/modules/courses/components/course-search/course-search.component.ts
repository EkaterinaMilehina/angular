import { Component, EventEmitter, Input, OnChanges, OnDestroy, OnInit, Output, SimpleChanges } from '@angular/core';
import { Subject, Subscription } from 'rxjs';
import { debounceTime, distinctUntilChanged, filter, map } from 'rxjs/operators';

@Component({
  selector: 'app-course-search',
  templateUrl: './course-search.component.html',
  styleUrls: ['./course-search.component.scss'],
})
export class CourseSearchComponent implements OnInit, OnDestroy, OnChanges {
  @Input() query = '';
  searchQuery = '';
  @Output() search = new EventEmitter<string>();

  private input$ = new Subject<KeyboardEvent>();
  private sub?: Subscription;

  ngOnInit(): void {
    this.sub = this.input$
      .pipe(
        map(e => (e.target as HTMLInputElement)?.value ?? ''),
        map(v => v.trim()),
        filter(v => v.length === 0 || v.length >= 3),
        debounceTime(250),
        distinctUntilChanged()
      )
      .subscribe(v => this.search.emit(v));
  }

  ngOnDestroy(): void { this.sub?.unsubscribe(); }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['query']) {
      this.searchQuery = this.query ?? '';
    }
  }

  onKeyup(event: KeyboardEvent): void {
    this.input$.next(event);
  }
}
