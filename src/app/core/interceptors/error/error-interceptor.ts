import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { ToastService } from '../../services/toast/toast-service';
import { inject } from '@angular/core';
import { retry, catchError, throwError, timer } from 'rxjs';
import { mapApiError } from './error.mapper';

function isRetryable(error: unknown): boolean {
  if (error instanceof HttpErrorResponse) {
    return error.status === 0 || error.status >= 500;
  }
  return false;
}

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const toast = inject(ToastService);

  return next(req).pipe(
    retry({
      count: 2,
      delay: (error, retryCount) => {
        if (!isRetryable(error)) {
          throw error;
        }
        return timer(1000 * retryCount);
      },
    }),

    catchError((error) => {
      const message = mapApiError(error);
      toast.error(message);
      return throwError(() => error);
    }),
  );
};
