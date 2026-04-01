import { HttpErrorResponse } from '@angular/common/http';
import { IApiERROR } from '../../models/IApiERROR';

export function mapApiError(error: HttpErrorResponse): string {
  const apiError = error.error as Partial<IApiERROR>;

  if (!navigator.onLine) {
    return 'No internet connection';
  }

  switch (error.status) {
    case 400:
      return apiError?.error || 'Invalid request';
    case 401:
      return 'None or invalid credentials provided in access to secured resource';
    case 403:
      return 'Not authorized to perform resource operation';
    case 404:
      return apiError?.error || 'Resource or referenced resource not found';
    case 429:
      return apiError?.error || 'Request limiting exceeded,';
    case 500:
      return 'Internal service error';
    default:
      return apiError?.error || 'Something went wrong';
  }
}
