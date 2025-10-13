import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'filter' })
export class FilterPipe implements PipeTransform {
  transform<T>(items: T[] | null | undefined, search = '', key?: string): T[] {
    if (!Array.isArray(items)) return [];
    const q = (search ?? '').toString().trim().toLowerCase();
    if (!q) return items;

    if (!key) {
      return items.filter((it) => JSON.stringify(it).toLowerCase().includes(q));
    }
    return items.filter((it: any) => {
      const val = (it?.[key] ?? '').toString().toLowerCase();
      return val.includes(q);
    });
  }
}


