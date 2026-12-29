import { Component, effect, inject, signal } from '@angular/core';
import { GameStateService } from '../../../../core/game/game-state.service';
import { rejectionKey } from '../../../game/notifications/rejection-messages';
import { TranslocoPipe } from '@jsverse/transloco';

@Component({
  selector: 'app-rejection-toast',
  imports: [TranslocoPipe],
  templateUrl: './rejection-toast.component.html',
  styleUrl: './rejection-toast.component.scss',
})
export class RejectionToastComponent
{
  private gameState = inject(GameStateService);
  readonly message = signal<string | null>(null);

  constructor()
  {
    effect(onCleanup =>
    {
      const rejection = this.gameState.lastRejection();

      if (!rejection || Date.now() - rejection.at > 3000)
        return;

      this.message.set(rejectionKey(rejection.reason));
      const timer = setTimeout(() => this.message.set(null), 3000);
      onCleanup(() => clearTimeout(timer));
    });
  }
}
