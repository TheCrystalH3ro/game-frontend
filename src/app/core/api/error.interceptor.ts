import { HttpInterceptorFn } from "@angular/common/http";
import { inject } from "@angular/core";
import { AuthService } from "../auth/auth.service";
import { Router } from "@angular/router";
import { catchError, throwError } from "rxjs";
import { parseApiError } from "./api-error";
import { buildUrl } from "./api-url.util";
import { AUTH_ENDPOINTS } from '../auth/auth.endpoints';

export const errorInterceptor: HttpInterceptorFn = (req, next) =>
{
  const auth = inject(AuthService);
  const router = inject(Router);

  return next(req).pipe(
    catchError((err: unknown) =>
    {
      const { status, code } = parseApiError(err);
      const isAuthCall = req.url === buildUrl(AUTH_ENDPOINTS.login) || req.url === buildUrl(AUTH_ENDPOINTS.register);

      if (status === 401 && !isAuthCall && (code === 'token_expired' || code === 'unauthorized'))
      {
        auth.logout();
        router.navigate(['/login']);
      }

      return throwError(() => err);
    })
  );
}
