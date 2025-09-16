import type { Request, Response, NextFunction } from 'express';
import { HttpErrorBase } from '../core/HttpError';
import { contentTypeProblemJson, problemFromCore, buildHeadersFromCore } from '../core/problemDetails';

export function errorHandler() {
  return function expressProblemErrorHandler(err: unknown, _req: Request, res: Response, _next: NextFunction) {
    if (res.headersSent) return;

    const core = err instanceof HttpErrorBase ? err : new HttpErrorBase((err as any)?.message ?? null);
    res.status(core.status);
    for (const [k, v] of Object.entries(buildHeadersFromCore(core))) res.setHeader(k, v);
    res.setHeader('Content-Type', contentTypeProblemJson);
    res.json(problemFromCore(core));
  };
}

export function notFoundHandler() {
  return function expressNotFound(_req: Request, res: Response) {
    res.status(404).setHeader('Content-Type', contentTypeProblemJson).json({ type: 'about:blank', title: 'Not Found', status: 404 });
  };
}


