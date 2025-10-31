import { Injectable } from '@angular/core';
import { HttpErrorResponse, HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { MessageService } from 'primeng/api';

@Injectable()
export class ErrorInterceptor implements HttpInterceptor {
  constructor(private messages: MessageService) {}

  intercept(req: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    return next.handle(req).pipe(
      catchError((err: unknown) => {
        let summary = 'Error';
        let detail = 'Request failed';

        if (err instanceof HttpErrorResponse) {
          summary = `${err.status} ${err.statusText || 'Error'}`;
          detail = err.message || detail;
        } else if ((err as any)?.message) {
          detail = (err as any).message;
        }

        this.messages.add({ severity: 'error', summary, detail });
        return throwError(() => err);
      })
    );
  }
}


