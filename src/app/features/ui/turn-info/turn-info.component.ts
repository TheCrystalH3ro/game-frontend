import { Component, computed, input } from '@angular/core';
import { MAX_MOVES_PER_TURN } from '../../../core/game/game.constants';
import { range } from '../../../core/helpers/math.util';
import { TranslocoPipe } from '@jsverse/transloco';
import { IconComponent } from '../../game/icons/icon.component';

@Component({
  selector: 'app-turn-info',
  imports: [TranslocoPipe, IconComponent],
  templateUrl: './turn-info.component.html',
  styleUrl: './turn-info.component.scss',
})
export class TurnInfoComponent
{
  readonly turnNumber = input.required<number>();
  readonly movesRemaining = input.required<number>();

  readonly activeName = input<string>("");
  readonly isMine = input<boolean>(false);
  readonly awaitingAttack = input<boolean>(false);

  readonly moveSlots = computed(() =>
  {
    return range(Math.max(MAX_MOVES_PER_TURN, this.movesRemaining()));
  });
}
