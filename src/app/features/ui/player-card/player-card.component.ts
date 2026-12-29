import { Component, computed, input, output } from '@angular/core';
import { HeroAvatarComponent } from '../hero-avatar/hero-avatar.component';
import { range } from '../../../core/helpers/math.util';
import { TranslocoPipe } from '@jsverse/transloco';
import { IconComponent } from '../../game/icons/icon.component';

@Component({
  selector: 'app-player-card',
  imports: [HeroAvatarComponent, TranslocoPipe, IconComponent],
  templateUrl: './player-card.component.html',
  styleUrl: './player-card.component.scss',
})
export class PlayerCardComponent
{
  readonly name = input.required<string>();
  readonly health = input.required<number>();
  readonly color = input.required<string>();

  readonly maxHealth = input.required<number>();
  readonly treasure = input<number>(0);

  readonly isActive = input<boolean>(false);
  readonly isLocal = input<boolean>(false);
  readonly isLeader = input<boolean>(false);
  readonly isOpen = input<boolean>(false);

  readonly toggle = output<void>();

  readonly heartSlots = computed(() =>
  {
    return range(Math.max(this.maxHealth(), this.health()));
  });
}
