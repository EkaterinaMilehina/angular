import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'duration'
})
export class DurationPipe implements PipeTransform {
  transform(totalMinutes: number | null | undefined): string {
    const minutes = Number(totalMinutes ?? 0);
    if (!minutes || minutes < 0) {
      return '0 минут';
    }

    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;

    if (hours === 0) {
      return `${mins} ${this.plural(mins, ['минута', 'минуты', 'минут'])}`;
    }

    const hoursPart = `${hours} ${this.plural(hours, ['час', 'часа', 'часов'])}`;
    const minsPart = mins > 0 ? ` ${mins} ${this.plural(mins, ['минута', 'минуты', 'минут'])}` : '';
    return hoursPart + minsPart;
  }

  private plural(value: number, forms: [string, string, string]): string {
    const n = Math.abs(value) % 100;
    const n1 = n % 10;
    if (n > 10 && n < 20) return forms[2];
    if (n1 > 1 && n1 < 5) return forms[1];
    if (n1 === 1) return forms[0];
    return forms[2];
  }
}


