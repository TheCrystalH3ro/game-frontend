import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from "@angular/router";
import { AuthPageMeta, isAuthPageMeta } from '../auth.model';
import { TranslocoPipe } from '@jsverse/transloco';

@Component({
  selector: 'app-auth-layout.component',
  imports: [RouterOutlet, RouterLink, TranslocoPipe],
  templateUrl: './auth-layout.component.html',
  styleUrl: './auth-layout.component.scss',
})
export class AuthLayoutComponent
{
  activePage = signal<AuthPageMeta | null>(null);

  onActivate(component: unknown) : void
  {
    this.activePage.set(isAuthPageMeta(component) ? component : null);
  }

  onDeactivate() : void
  {
    this.activePage.set(null);
  }
}
