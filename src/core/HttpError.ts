export interface HttpError extends Error {
  status: number;
}

export interface HttpProblem extends HttpError {
  type: string;
  title: string;
  detail: string | null;
  instance: string | null;
  extensions: Record<string, unknown> | null;
}

export class HttpErrorBase extends Error implements HttpProblem {
  type: string = 'about:blank';
  status: number = 500;
  title: string = 'Internal Server Error';
  detail: string | null = null;
  instance: string | null = null;
  extensions: Record<string, unknown> | null = null;
  headers: Record<string, string> | null = null;

  constructor(options?: { detail?: string | null; instance?: string | null; extensions?: Record<string, unknown> | null; headers?: Record<string, string> | null }) {
    super();
    this.detail = options?.detail ?? null;
    this.instance = options?.instance ?? null;
    this.extensions = options?.extensions ?? null;
    this.headers = options?.headers ?? null;
  }
}

export function isHttpError(error: unknown): error is HttpError {
  return error instanceof HttpErrorBase;
}

export function isClientError(error: unknown): boolean {
  return error instanceof HttpErrorBase && error.status >= 400 && error.status < 500;
}

export function isServerError(error: unknown): boolean {
  return error instanceof HttpErrorBase && error.status >= 500 && error.status < 600;
}