import { HttpErrorResponse, HttpInterceptorFn, HttpResponse } from "@angular/common/http";
import { environment } from "../../../environments/environment";
import { buildUrl } from "../api/api-url.util";
import { AUTH_ENDPOINTS } from "./auth.endpoints";
import { delay, of, throwError } from "rxjs";
import { LoginRequest } from "./auth.model";

export const mockAuthInterceptor: HttpInterceptorFn = (req, next) =>
{
  if (!environment.useMockAuth)
  {
    return next(req);
  }

  if (req.method === 'POST' && req.url === buildUrl(AUTH_ENDPOINTS.login))
  {
    const body = req.body as LoginRequest;

    if (body.username === 'fail')
    {
      return throwError(() => new HttpErrorResponse({
        status: 401,
        error: { error: { code: 'invalid_credentials' } }
      })).pipe(delay(300));
    }

    return of(new HttpResponse({ status: 200, body: { token: 'mock-jwt-token' } })).pipe(delay(300));
  }

  if (req.method === 'POST' && req.url === buildUrl(AUTH_ENDPOINTS.register)) {
    return of(new HttpResponse({ status: 201, body: undefined })).pipe(delay(300));
  }

  return next(req);
}
