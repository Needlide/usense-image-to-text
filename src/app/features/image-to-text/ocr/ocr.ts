import { Service } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, map, Observable, throwError } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { OcrBlock, OcrError } from './ocr.models';

const GENERIC_MESSAGE = 'Something went wrong. Please try again.';

@Service()
export class Ocr {
  private readonly http = inject(HttpClient);

  /** Resolves with the detected text, or an empty string if none was found. */
  extractText(file: File): Observable<string> {
    const body = new FormData();
    body.append('image', file);

    return this.http.post<OcrBlock[]>(`${environment.apiUrl}`, body).pipe(
      map((blocks) =>
        blocks
          .map((block) => block.text)
          .join(' ')
          .trim(),
      ),
      catchError((error: unknown) => throwError(() => toOcrError(error))),
    );
  }
}

function toOcrError(error: unknown): OcrError {
  if (!(error instanceof HttpErrorResponse)) {
    return new OcrError(GENERIC_MESSAGE);
  }

  const { status } = error;

  if (status === 0) {
    return new OcrError('Could not reach the server. Check your connection and try again.', status);
  }
  if (status === 429) {
    return new OcrError('Too many requests. Please wait a moment and try again.', status);
  }
  if (status >= 500) {
    return new OcrError(
      'The text recognition service is having problems. Please try again later.',
      status,
    );
  }

  return new OcrError(apiMessage(error) ?? GENERIC_MESSAGE, status);
}

// Retrieve a message from error property of the response
function apiMessage(error: HttpErrorResponse): string | null {
  const body: unknown = error.error;
  if (
    typeof body === 'object' &&
    body !== null &&
    'error' in body &&
    typeof body.error === 'string'
  ) {
    return body.error;
  }
  return null;
}
