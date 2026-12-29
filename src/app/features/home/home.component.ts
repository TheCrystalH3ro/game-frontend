import { Component, inject } from '@angular/core';
import { AuthService } from '../../core/auth/auth.service';
import { Router } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';

@Component({
  selector: 'app-home.component',
  imports: [TranslocoPipe],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent
{
  private authService = inject(AuthService);
  private router = inject(Router);

  enterGame(value: string): void
  {
    const id = Number(value);

    if (Number.isInteger(id) && id > 0)
      this.router.navigate(['/game', id]);
  }

  onLogout(): void
  {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
