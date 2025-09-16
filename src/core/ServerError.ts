import { HttpErrorBase } from "./HttpError";

export class InternalServerError extends HttpErrorBase {
  status: number = 500;
  title: string = 'Internal Server Error';
}

export class NotImplemented extends HttpErrorBase {
  status: number = 501;
  title: string = 'Not Implemented';
}

export class BadGateway extends HttpErrorBase {
  status: number = 502;
  title: string = 'Bad Gateway';
}

export class ServiceUnavailable extends HttpErrorBase {
  retryAfter: number | null = null;
  status: number = 503;
  title: string = 'Service Unavailable';

  constructor(options?: { detail?: string | null; instance?: string | null; extensions?: Record<string, unknown> | null; retryAfter?: number | null; headers?: Record<string, string> | null }) {
    super(options);
    this.retryAfter = options?.retryAfter ?? null;
  }
}

export class GatewayTimeout extends HttpErrorBase {
  status: number = 504;
  title: string = 'Gateway Timeout';
}

export class HTTPVersionNotSupported extends HttpErrorBase {
  status: number = 505;
  title: string = 'HTTP Version Not Supported';
}

export class InsufficientStorage extends HttpErrorBase {
  status: number = 507;
  title: string = 'Insufficient Storage';
}

export class LoopDetected extends HttpErrorBase {
  status: number = 508;
  title: string = 'Loop Detected';
}

export class NotExtended extends HttpErrorBase {
  status: number = 510;
  title: string = 'Not Extended';
}

export class NetworkAuthenticationRequired extends HttpErrorBase {
  status: number = 511;
  title: string = 'Network Authentication Required';
}
