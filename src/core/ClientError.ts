import { HttpErrorBase } from "./HttpError";

export class BadRequest extends HttpErrorBase {
  status: number = 400;
  title: string = 'Bad Request';
}

export class Unauthorized extends HttpErrorBase {
  wwwAuthenticate: string | null = null;
  status: number = 401;
  title: string = 'Unauthorized';

  constructor(options?: { detail?: string | null; instance?: string | null; extensions?: Record<string, unknown> | null; wwwAuthenticate?: string | null; headers?: Record<string, string> | null }) {
    super(options);
    this.wwwAuthenticate = options?.wwwAuthenticate ?? null;
  }
}

export class Forbidden extends HttpErrorBase {
  status: number = 403;
  title: string = 'Forbidden';
}

export class NotFound extends HttpErrorBase {
  status: number = 404;
  title: string = 'Not Found';
}

export class MethodNotAllowed extends HttpErrorBase {
  allow: string[];
  status: number = 405;
  title: string = 'Method Not Allowed';

  constructor(options?: { detail?: string | null; instance?: string | null; extensions?: Record<string, unknown> | null; allow?: string[]; headers?: Record<string, string> | null }) {
    super(options);
    this.allow = options?.allow ?? [];
  }
}

export class NotAcceptable extends HttpErrorBase {
  status: number = 406;
  title: string = 'Not Acceptable';
}

export class ProxyAuthenticationRequired extends HttpErrorBase {
  status: number = 407;
  title: string = 'Proxy Authentication Required';
}

export class RequestTimeout extends HttpErrorBase {
  status: number = 408;
  title: string = 'Request Timeout';
}

export class Conflict extends HttpErrorBase {
  retryAfter: number | null = null;
  status: number = 409;
  title: string = 'Conflict';

  constructor(options?: { detail?: string | null; instance?: string | null; extensions?: Record<string, unknown> | null; retryAfter?: number | null; headers?: Record<string, string> | null }) {
    super(options);
    this.retryAfter = options?.retryAfter ?? null;
  }
}

export class Gone extends HttpErrorBase {
  status: number = 410;
  title: string = 'Gone';
}

export class LengthRequired extends HttpErrorBase {
  status: number = 411;
  title: string = 'Length Required';
}

export class PreconditionFailed extends HttpErrorBase {
  status: number = 412;
  title: string = 'Precondition Failed';
}

export class PayloadTooLarge extends HttpErrorBase {
  status: number = 413;
  title: string = 'Payload Too Large';
}

export class URITooLong extends HttpErrorBase {
  status: number = 414;
  title: string = 'URI Too Long';
}

export class UnsupportedMediaType extends HttpErrorBase {
  status: number = 415;
  title: string = 'Unsupported Media Type';
}

export class RangeNotSatisfiable extends HttpErrorBase {
  status: number = 416;
  title: string = 'Range Not Satisfiable';
}

export class ExpectationFailed extends HttpErrorBase {
  status: number = 417;
  title: string = 'Expectation Failed';
}

export class IAmATeapot extends HttpErrorBase {
  status: number = 418;
  title: string = "I'm a Teapot";
}

export class UnprocessableContent extends HttpErrorBase {
  status: number = 422;
  title: string = 'Unprocessable Content';
}

export class TooEarly extends HttpErrorBase {
  status: number = 425;
  title: string = 'Too Early';
}

export class UpgradeRequired extends HttpErrorBase {
  status: number = 426;
  title: string = 'Upgrade Required';
}

export class PreconditionRequired extends HttpErrorBase {
  status: number = 428;
  title: string = 'Precondition Required';
}

export class TooManyRequests extends HttpErrorBase {
  retryAfter: number | null = null;
  status: number = 429;
  title: string = 'Too Many Requests';

  constructor(options?: { detail?: string | null; instance?: string | null; extensions?: Record<string, unknown> | null; retryAfter?: number | null; headers?: Record<string, string> | null }) {
    super(options);
    this.retryAfter = options?.retryAfter ?? null;
  }
}

export class RequestHeaderFieldsTooLarge extends HttpErrorBase {
  status: number = 431;
  title: string = 'Request Header Fields Too Large';
}

export class UnavailableForLegalReasons extends HttpErrorBase {
  status: number = 451;
  title: string = 'Unavailable For Legal Reasons';
}
