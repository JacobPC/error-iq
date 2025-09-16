import { HttpErrorBase } from './HttpError';

export const contentTypeProblemJson = 'application/problem+json';

export function buildHeadersFromCore(err: HttpErrorBase): Record<string, string> {
  const headers: Record<string, string> = {};
  if ((err as any).wwwAuthenticate) headers['WWW-Authenticate'] = String((err as any).wwwAuthenticate);
  if ((err as any).retryAfter != null) headers['Retry-After'] = String((err as any).retryAfter);
  if (Array.isArray((err as any).allow) && (err as any).allow.length > 0) headers['Allow'] = (err as any).allow.join(', ');
  return headers;
}

export function problemFromCore(err: HttpErrorBase) {
  const status = err.status;
  const type = err.type ?? 'about:blank';
  const title = err.title;
  const { detail, instance } = err;

  const doc: Record<string, unknown> = { type, title, status };
  if (detail != null) doc.detail = detail;
  if (instance != null) doc.instance = instance;
  if (err.extensions) {
    for (const [key, value] of Object.entries(err.extensions)) {
      if (key !== 'type' && key !== 'title' && key !== 'status' && key !== 'detail' && key !== 'instance') {
        (doc as any)[key] = value;
      }
    }
  }
  return doc;
}


