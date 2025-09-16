import type { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify';
import { contentTypeProblemJson, problemFromCore, buildHeadersFromCore } from '../core/problemDetails';
import { HttpErrorBase } from '../core/HttpError';

export function registerFastifyHandler(app: FastifyInstance) {
  app.setErrorHandler((err: unknown, _req: FastifyRequest, reply: FastifyReply) => {
    const core = err instanceof HttpErrorBase ? err : new HttpErrorBase((err as any)?.message ?? null);
    for (const [k, v] of Object.entries(buildHeadersFromCore(core))) reply.header(k, v);
    reply.code(core.status).header('Content-Type', contentTypeProblemJson).send(problemFromCore(core));
  });

  app.setNotFoundHandler((_req, reply) => {
    reply.code(404).header('Content-Type', contentTypeProblemJson).send({ type: 'about:blank', title: 'Not Found', status: 404 });
  });
}


