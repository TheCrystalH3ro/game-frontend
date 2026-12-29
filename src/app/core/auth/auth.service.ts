import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { LoginRequest, LoginResponse, RegisterRequest } from './auth.model';
import { Observable, tap } from 'rxjs';
import { buildUrl } from '../api/api-url.util';
import { AUTH_ENDPOINTS } from './auth.endpoints';

const TOKEN_KEY = 'karak_token';

@Injectable({ providedIn: 'root' })
export class AuthService
{
  private http = inject(HttpClient);

  private tokenSig = signal<string | null>(localStorage.getItem(TOKEN_KEY));
  readonly isAuthenticated = computed(() => !!this.tokenSig());
  readonly token = this.tokenSig.asReadonly();

  register(req: RegisterRequest) : Observable<void>
  {
    return this.http.post<void>(buildUrl(AUTH_ENDPOINTS.register), req);
  }

  login(req: LoginRequest) : Observable<LoginResponse>
  {
    return this.http.post<LoginResponse>(buildUrl(AUTH_ENDPOINTS.login), req).pipe(
      tap(res => {
        localStorage.setItem(TOKEN_KEY, res.token);
        this.tokenSig.set(res.token);
      })
    );
  }

  logout() : void
  {
    localStorage.removeItem(TOKEN_KEY);
    this.tokenSig.set(null);
  }
}
