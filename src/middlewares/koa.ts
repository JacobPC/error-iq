import type { Context, Next } from 'koa';
import { contentTypeProblemJson, problemFromCore, buildHeadersFromCore } from '../core/problemDetails';
import { HttpErrorBase } from '../core/HttpError';

export function errorMiddleware() {
  return async function koaProblemError(ctx: Context, next: Next) {
    try {
      await next();
      if (ctx.status === 404 && !ctx.body) {
        ctx.status = 404;
        ctx.set('Content-Type', contentTypeProblemJson);
        ctx.body = { type: 'about:blank', title: 'Not Found', status: 404 };
      }
    } catch (err) {
      const core = err instanceof HttpErrorBase ? err : new HttpErrorBase((err as any)?.message ?? null);
      ctx.status = core.status;
      for (const [k, v] of Object.entries(buildHeadersFromCore(core))) ctx.set(k, v);
      ctx.set('Content-Type', contentTypeProblemJson);
      ctx.body = problemFromCore(core);
    }
  };
}


