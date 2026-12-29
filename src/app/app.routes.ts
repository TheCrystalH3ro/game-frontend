import { Routes } from '@angular/router';
import { LoginComponent } from './features/auth/login/login.component';
import { AuthLayoutComponent } from './features/auth/auth-layout/auth-layout.component';
import { RegisterComponent } from './features/auth/register/register.component';
import { authGuard, guestGuard } from './core/auth/auth.guard';
import { HomeComponent } from './features/home/home.component';
import { NotFoundComponent } from './features/not-found/not-found.component';
import { GamePageComponent } from './features/game/game-page/game-page.component';

export const routes: Routes =
[
  {
    path: '',
    component: HomeComponent,
    pathMatch: 'full',
    canActivate: [authGuard]
  },
  {
    path: '',
    component: AuthLayoutComponent,
    canActivate: [guestGuard],
    children: [
      { path: 'login', component: LoginComponent },
      { path: 'register', component: RegisterComponent },
    ],
  },
  {
    path: 'game/:sessionId',
    component: GamePageComponent,
    canActivate: [authGuard]
  },
  { path: '**', component: NotFoundComponent }
];
