import { Component, forwardRef } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'duration-input',
  templateUrl: './duration-input.component.html',
  styleUrls: ['./duration-input.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => DurationInputComponent),
      multi: true,
    },
  ]
})
export class DurationInputComponent implements ControlValueAccessor {
  minutes = 0;
  disabled = false;

  private propagateChange: (value: number) => void = () => {};
  private propagateTouched: () => void = () => {};

  updateMinutes(value: string | number): void {
    const v = Number(value ?? 0);
    this.minutes = isNaN(v) ? 0 : v;
    this.propagateChange(this.minutes);
  }

  onInput(event: Event): void {
    const target = event.target as HTMLInputElement | null;
    const value = target ? target.value : '';
    this.updateMinutes(value);
    this.propagateTouched();
  }

  writeValue(value: number | null): void {
    this.minutes = Number(value ?? 0);
  }
  registerOnChange(fn: (value: number) => void): void { this.propagateChange = fn; }
  registerOnTouched(fn: () => void): void { this.propagateTouched = fn; }
  setDisabledState(isDisabled: boolean): void { this.disabled = isDisabled; }
}


