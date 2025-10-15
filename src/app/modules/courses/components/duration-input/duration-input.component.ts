import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'duration-input',
  templateUrl: './duration-input.component.html',
  styleUrls: ['./duration-input.component.scss']
})
export class DurationInputComponent {
  @Input() minutes = 0;
  @Output() minutesChange = new EventEmitter<number>();

  onChange(value: string | number): void {
    const v = Number(value ?? 0);
    this.minutes = isNaN(v) ? 0 : v;
    this.minutesChange.emit(this.minutes);
  }

  onInput(event: Event): void {
    const target = event.target as HTMLInputElement | null;
    const value = target ? target.value : '';
    this.onChange(value);
  }
}


