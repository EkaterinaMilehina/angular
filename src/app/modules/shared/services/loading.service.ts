import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { map, distinctUntilChanged } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class LoadingService {
  private readonly counter = new BehaviorSubject<number>(0);
  readonly isLoading$: Observable<boolean> = this.counter.asObservable().pipe(
    map(v => v > 0),
    distinctUntilChanged()
  );

  get isLoading(): boolean { return this.counter.value > 0; }

  show(): void { this.counter.next(this.counter.value + 1); }
  hide(): void {
    const next = Math.max(0, this.counter.value - 1);
    this.counter.next(next);
  }
}


