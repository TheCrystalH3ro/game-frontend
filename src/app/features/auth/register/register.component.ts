import { Component, inject, signal } from '@angular/core';
import { AuthService } from '../../../core/auth/auth.service';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RegisterRequest } from '../../../core/auth/auth.model';
import { AuthPageMeta } from '../auth.model';
import { Observable } from 'rxjs';
import { errorKeyFor, parseApiError } from '../../../core/api/api-error';
import { TranslocoPipe } from '@jsverse/transloco';

@Component({
  selector: 'app-register.component',
  imports: [ReactiveFormsModule, TranslocoPipe],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss',
})
export class RegisterComponent implements AuthPageMeta
{
  private authService = inject(AuthService);
  private fb = inject(FormBuilder);

  registerForm = this.fb.group({
    username: ['', Validators.required],
    password: ['', Validators.required]
  });

  subtitleKey = 'auth.register.title';
  switchTextKey = 'auth.register.switchText';
  switchLinkTextKey = 'auth.register.switchLink';
  switchLinkPath = '/login';

  isSubmitted = signal<boolean>(false);

  errorKey = signal<string | null>(null);

  isSubmitting = signal(false);

  private createRequest() : RegisterRequest | null
  {
    if (!this.registerForm.valid)
      return null;

    const username = this.registerForm.value.username ?? '';
    const password = this.registerForm.value.password ?? '';

    return { username, password };
  }

  private register() : Observable<void> | null
  {
    const req = this.createRequest();

    if (req == null)
      return null;

    return this.authService.register(req);
  }

  processRegistration() : void
  {
    this.isSubmitted.set(false);
    this.errorKey.set(null);

    this.isSubmitting.set(true);

    this.register()?.subscribe({
      next: () => {
        this.isSubmitting.set(false);
        this.isSubmitted.set(true);
        this.registerForm.reset();
      },
      error: (err: unknown) => {
        this.isSubmitting.set(false);
        const e = parseApiError(err);
        this.errorKey.set(errorKeyFor(e.code));
      },
    });
  }
}
