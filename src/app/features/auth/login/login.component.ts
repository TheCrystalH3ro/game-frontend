import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../../core/auth/auth.service';
import { LoginRequest, LoginResponse } from '../../../core/auth/auth.model';
import { AuthPageMeta } from '../auth.model';
import { Observable } from 'rxjs';
import { Router } from '@angular/router';
import { errorKeyFor, parseApiError } from '../../../core/api/api-error';
import { TranslocoPipe } from '@jsverse/transloco';

@Component({
  selector: 'app-login.component',
  imports: [ReactiveFormsModule, TranslocoPipe],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent implements AuthPageMeta
{
  private authService = inject(AuthService);
  private fb = inject(FormBuilder);
  private router = inject(Router);

  loginForm = this.fb.group({
    username: ['', [Validators.required]],
    password: ['', [Validators.required]]
  });

  subtitleKey = 'auth.login.title';
  switchTextKey = 'auth.login.switchText';
  switchLinkTextKey = 'auth.login.switchLink';
  switchLinkPath = '/register';

  errorKey = signal<string | null>(null);

  isSubmitting = signal(false);

  private createRequest() : LoginRequest | null
  {
    if (!this.loginForm.valid)
      return null;

    const username = this.loginForm.value.username ?? '';
    const password = this.loginForm.value.password ?? '';

    return { username, password };
  }

  private login() : Observable<LoginResponse> | null
  {
    const req = this.createRequest();

    if (req == null)
      return null;

    return this.authService.login(req);
  }

  processLogin() : void
  {
    this.errorKey.set(null);

    this.isSubmitting.set(true);

    this.login()?.subscribe({
      next: (response) => {
        this.isSubmitting.set(false);
        this.router.navigate(['/']);
      },
      error: (err: unknown) => {
        this.isSubmitting.set(false);
        const e = parseApiError(err);
        this.errorKey.set(errorKeyFor(e.code));
      },
    });
  }
}
