import type { ExceptionFilter, ArgumentsHost } from '@nestjs/common';
import { HttpErrorBase } from '../core/HttpError';
import { contentTypeProblemJson, problemFromCore, buildHeadersFromCore } from '../core/problemDetails';

// Note: No decorator is used to keep build simple.
// Register with Nest using: app.useGlobalFilters(new ProblemFilter())
export class ProblemFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();

    const core = exception instanceof HttpErrorBase ? exception : new HttpErrorBase((exception as any)?.message ?? null);
    for (const [k, v] of Object.entries(buildHeadersFromCore(core))) response.setHeader(k, v);
    response.status(core.status).setHeader('Content-Type', contentTypeProblemJson).json(problemFromCore(core));
  }
}



