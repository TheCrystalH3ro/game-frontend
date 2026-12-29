import { Component, computed, DestroyRef, effect, inject, input, numberAttribute, untracked } from '@angular/core';
import { DungeonGridComponent } from '../dungeon-grid/dungeon-grid.component';
import { GameSyncService } from '../../../core/game/game-sync.service';
import { AttackPanelComponent } from '../attack-panel/attack-panel.component';
import { DiceOverlayComponent } from '../dice-overlay/dice-overlay.component';
import { GameStateService } from '../../../core/game/game-state.service';
import { CombatPresentationService } from '../../../core/game/combat-presentation.service';
import { GameActionsService } from '../../../core/game/game-actions.service';
import { GameHudComponent } from '../../ui/game-hud/game-hud.component';
import { TurnAnnouncementComponent } from '../../ui/turn-announcement/turn-announcement.component';
import { TileActionsComponent } from '../../ui/tile-actions/tile-actions.component';
import { TranslocoPipe } from '@jsverse/transloco';

@Component({
  selector: 'app-game-page',
  imports: [DungeonGridComponent, AttackPanelComponent, DiceOverlayComponent, GameHudComponent, TurnAnnouncementComponent, TileActionsComponent, TranslocoPipe],
  templateUrl: './game-page.component.html',
  styleUrl: './game-page.component.scss',
})
export class GamePageComponent
{
  private gameState = inject(GameStateService);
  private actions = inject(GameActionsService);
  private sync = inject(GameSyncService);
  private presentation = inject(CombatPresentationService);

  readonly sessionId = input.required({ transform: numberAttribute });
  protected readonly status = this.sync.status;
  protected readonly connection = this.sync.connection;

  protected readonly combatPhase = this.presentation.phase;
  protected readonly rolls = this.presentation.rolls;
  protected readonly combatResult = this.presentation.result;

  constructor()
  {
    effect(() =>
    {
      const id = this.sessionId();
      untracked(() => void this.sync.connect(id));
    })

    inject(DestroyRef).onDestroy(() => this.sync.disconnect());
  }

  protected retry(): void
  {
    void this.sync.connect(this.sessionId());
  }

  protected readonly isCombatVisible = computed<boolean>(() =>
  {
    const state = this.gameState.state();

    return state.status === 'active' && state.localUserId !== null && state.activeUserId === state.localUserId && state.turnState === 'awaiting_attack' && this.gameState.pending() === null && this.presentation.phase() === 'idle';
  });

  protected readonly monsterStrength = computed<number>(() =>
  {
    const monster = this.gameState.getActiveMonster();

    if (monster == null)
      return 0;

    return monster.strength;
  });

  protected readonly monsterType = computed(() => this.gameState.getActiveMonster()?.monsterType);

  protected onCombatAttack()
  {
    this.actions.attack();
  }
}
