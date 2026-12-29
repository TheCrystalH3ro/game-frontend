import { HttpErrorResponse } from "@angular/common/http";

export type ApiError =
{
  status: number;
  code: string;
  fields: Record<string, string>;
};

export function parseApiError(err: unknown): ApiError
{
  if (err instanceof HttpErrorResponse)
  {
    const body = err.error?.error;

    return {
      status: err.status,
      code: typeof body?.code === 'string' ? body.code : err.status === 0 ? 'network_error' : 'unknown_error',
      fields: body?.fields ?? {}
    };
  }

  return { status: 0, code: 'unknown_error', fields: {} };
}

const KNOWN_ERROR_CODES = new Set(
[
  'invalid_credentials',
  'username_taken',
  'validation_failed',
  'network_error',
  'token_expired',
  'unauthorized',
  'forbidden',
  'not_in_session',
  'bad_request',
  'not_found',
  'method_not_allowed',
  'internal_error',
  'unknown_error'
]);

export const errorKeyFor = (code: string): string => KNOWN_ERROR_CODES.has(code) ? `error.${code}` : 'error.unknown_error';
