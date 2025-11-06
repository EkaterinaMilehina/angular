import { Component, forwardRef, OnInit } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'authors-field',
  templateUrl: 'authors-field.component.html',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => AuthorsFieldComponent),
      multi: true,
    },
  ]
})
export class AuthorsFieldComponent implements ControlValueAccessor, OnInit {
  authors: string[] = [];
  suggestions: string[] = [];
  disabled = false;

  private onChange: (value: string[]) => void = () => {};
  private onTouched: () => void = () => {};

  private readonly apiUrl = 'http://localhost:3000';
  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.fetchAuthors('');
  }

  search(event: { query: string }): void {
    const q = (event?.query ?? '').trim();
    this.fetchAuthors(q);
  }

  private fetchAuthors(query: string): void {
    const url = query ? `${this.apiUrl}/authors?q=${encodeURIComponent(query)}` : `${this.apiUrl}/authors`;
    this.http.get<Array<string | { name: string }>>(url).subscribe((data) => {
      this.suggestions = data.map((a: any) => (typeof a === 'string' ? a : a.name));
    });
  }

  onSelectionChange(next: string[]): void {
    if (this.disabled) return;
    this.authors = next ?? [];
    this.onChange(this.authors);
    this.onTouched();
  }

  writeValue(value: string[] | null): void { this.authors = value ?? []; }
  registerOnChange(fn: (value: string[]) => void): void { this.onChange = fn; }
  registerOnTouched(fn: () => void): void { this.onTouched = fn; }
  setDisabledState(isDisabled: boolean): void { this.disabled = isDisabled; }
}


