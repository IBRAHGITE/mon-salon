import { HttpErrorResponse } from '@angular/common/http';

export function extractError(err: HttpErrorResponse): string {
  const firstValidation = err.error?.errors
    ? (Object.values(err.error.errors)[0] as string[])[0]
    : null;
  return firstValidation ?? err.error?.message ?? 'Une erreur est survenue.';
}
