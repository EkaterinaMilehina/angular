import { Pipe, PipeTransform } from '@angular/core';

type Direction = 'asc' | 'desc';

@Pipe({
  name: 'orderBy'
})
export class OrderByPipe implements PipeTransform {
  transform<T>(value: T[] | null | undefined, key?: string, direction: Direction = 'asc'): T[] {
    if (!Array.isArray(value) || !key) {
      return value ?? [] as T[];
    }

    const dir = direction === 'desc' ? -1 : 1;

    const getByPath = (obj: any, path: string): any => {
      return path.split('.').reduce((acc: any, part: string) => (acc == null ? acc : acc[part]), obj);
    };

    const normalized = [...value];
    normalized.sort((a: any, b: any) => {
      const av = getByPath(a, key);
      const bv = getByPath(b, key);

      if (av == null && bv == null) return 0;
      if (av == null) return 1 * dir;
      if (bv == null) return -1 * dir;

      const aVal = av instanceof Date ? av.getTime() : this.coerce(av);
      const bVal = bv instanceof Date ? bv.getTime() : this.coerce(bv);

      if (aVal < bVal) return -1 * dir;
      if (aVal > bVal) return 1 * dir;
      return 0;
    });

    return normalized;
  }

  private coerce(v: any): number | string | boolean {
    if (typeof v === 'number' || typeof v === 'string' || typeof v === 'boolean') return v;
    if (typeof v === 'object' && typeof v.valueOf === 'function') return v.valueOf();
    return String(v);
  }
}


