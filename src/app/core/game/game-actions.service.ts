import { inject, Injectable } from '@angular/core';
import { GameStateService } from './game-state.service';
import { GameApiService, LootChoice } from './game-api.service';
import { MoveOption } from './movement/movement-strategy';
import { parseApiError } from '../api/api-error';
import { CombatPresentationService } from './combat-presentation.service';
import { PendingCommand } from './models/commands.model';
import { Observable } from 'rxjs';
import { ItemSlot } from './models/inventory.model';

const COMMAND_TIMEOUT_MS = 8000;

@Injectable({
  providedIn: 'root',
})
export class GameActionsService
{
  private gameState = inject(GameStateService);
  private gameApi = inject(GameApiService);
  private presentation = inject(CombatPresentationService);

  move(option: MoveOption) : void
  {
    const ctx = this.context();

    if (!ctx || ctx.state.turnState !== 'normal')
      return;

    this.dispatch(
      commandId => ({
        commandId,
        kind: 'move',
        userId: ctx.userId,
        phase: 'sending',
        direction: option.direction,
        target: option.target,
        expectsNewTile: !option.targetTileExists,
      }),
      commandId => this.gameApi.move(ctx.sessionId, option.direction, commandId)
    );
  }

  attack() : void
  {
    const ctx = this.context();

    if (!ctx || ctx.state.turnState !== 'awaiting_attack')
      return;

    const started = this.dispatch(
      commandId => (
      {
        commandId,
        kind: 'attack',
        userId: ctx.userId,
        phase: 'sending'
      }),
      commandId => this.gameApi.attack(ctx.sessionId, commandId)
    );

    if (started)
      this.presentation.startRolling();
  }

  resolveLoot(choice: LootChoice): void
  {
    const ctx = this.context();

    if (!ctx || ctx.state.turnState !== 'awaiting_loot_choice')
      return;

    this.dispatch(
      commandId => ({
        commandId,
        kind: 'resolve_loot',
        userId: ctx.userId,
        phase: 'sending',
      }),
      commandId => this.gameApi.resolveLoot(ctx.sessionId, choice, commandId)
    );
  }

  pickup(discard?: ItemSlot): void
  {
    const ctx = this.context();

    if (!ctx || ctx.state.turnState !== 'normal')
      return;

    this.dispatch(
      commandId => ({
        commandId,
        kind: 'pickup',
        userId: ctx.userId,
        phase: 'sending',
      }),
      commandId => this.gameApi.pickup(ctx.sessionId, discard, commandId)
    );
  }

  openChest(): void
  {
    const ctx = this.context();

    if (!ctx || ctx.state.turnState !== 'normal')
      return;

    this.dispatch(
      commandId => ({
        commandId,
        kind: 'open_chest',
        userId: ctx.userId,
        phase: 'sending',
      }),
      commandId => this.gameApi.openChest(ctx.sessionId, commandId)
    );
  }

  private context()
  {
    const state = this.gameState.state();
    const { localUserId: userId, sessionId } = state;

    if (userId === null || sessionId === null)
      return null;

    if (state.status !== 'active' || state.activeUserId !== userId)
      return null;

    return { state, userId, sessionId };
  }

  private dispatch(build: (commandId: string) => PendingCommand, send: (commandId: string) => Observable<unknown>) : boolean
  {
    if (this.gameState.pending() !== null)
      return false;

    const commandId = crypto.randomUUID();
    this.gameState.beginPending(build(commandId));
    this.armTimeout(commandId);

    send(commandId).subscribe({
      next: () => this.gameState.markAwaitingEvent(commandId),
      error: err => this.rollback(commandId, parseApiError(err).code)
    });

    return true;
  }

  private armTimeout(commandId: string) : void
  {
    setTimeout(() =>
    {
      if (this.gameState.pending()?.commandId === commandId)
      {
        this.rollback(commandId, 'timeout')
      }
    }, COMMAND_TIMEOUT_MS);
  }

  private rollback(commandId: string, reason: string)
  {
    const pending = this.gameState.pending();

    if (pending?.commandId !== commandId)
      return;

    this.gameState.clearPending(commandId);
    this.gameState.reportRejection(reason);

    if (pending.kind === 'attack')
    {
      this.presentation.reset();
    }
  }
}
