import { Component, input } from '@angular/core';
import { CombatResult, DiceRoll, RollPhase } from '../../../core/game/models/combat.model';
import { TranslocoPipe } from '@jsverse/transloco';

@Component({
  selector: 'app-dice-overlay',
  imports: [TranslocoPipe],
  templateUrl: './dice-overlay.component.html',
  styleUrl: './dice-overlay.component.scss',
})
export class DiceOverlayComponent
{
  readonly phase = input<RollPhase>('idle');
  readonly rolls = input<DiceRoll | null>();
  readonly result = input<CombatResult | null>();

  protected readonly cells = [1, 2, 3, 4, 5, 6, 7, 8, 9];
}
