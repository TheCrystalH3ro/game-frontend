import { Component, input } from '@angular/core';

@Component({
  selector: 'app-hero-avatar',
  imports: [],
  templateUrl: './hero-avatar.component.html',
  styleUrl: './hero-avatar.component.scss',
})
export class HeroAvatarComponent
{
  readonly heroClass = input<string>("generic");
  readonly size = input<number>(40);
}
