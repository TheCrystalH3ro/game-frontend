import { Component, input } from '@angular/core';

export type IconName =
  | 'weapon' | 'key' |  'coin' | 'chest' | 'scroll-damage' | 'scroll-health' | 'heart' | 'crown' | 'swords' | 'target' | 'play';

@Component({
  selector: 'app-icon',
  imports: [],
  templateUrl: './icon.component.html',
  styleUrl: './icon.component.scss',
})
export class IconComponent
{
  readonly name = input.required<IconName>();
}
