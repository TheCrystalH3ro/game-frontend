import { Component, inject, computed, signal, HostListener } from '@angular/core';
import { getActivePlayer, PlayerState } from '../../../core/game/models/game-state.model';
import { PlayerCardComponent } from '../player-card/player-card.component';
import { TurnInfoComponent } from '../turn-info/turn-info.component';
import { InventoryBarComponent } from '../inventory-bar/inventory-bar.component';
import { GameStateService } from '../../../core/game/game-state.service';
import { PlayerColorsService } from '../../game/player-colors.service';
import { EventLogComponent } from '../notifications/event-log/event-log.component';
import { EMPTY_INVENTORY } from '../../../core/game/models/inventory.model';

@Component({
  selector: 'app-game-hud',
  imports: [PlayerCardComponent, TurnInfoComponent, InventoryBarComponent, EventLogComponent],
  templateUrl: './game-hud.component.html',
  styleUrl: './game-hud.component.scss',
})
export class GameHudComponent
{
  private readonly gameState = inject(GameStateService);
  private readonly colors = inject(PlayerColorsService);

  readonly players = computed<PlayerState[]>(() =>
  {
    const { turnOrder, players } = this.gameState.state();

    return turnOrder.map(id => players.get(id)).filter((p): p is PlayerState => p !== undefined);
  });

  readonly activeUserId = computed<number | null>(() => this.gameState.state().activeUserId);
  readonly localUserId = computed<number | null>(() => this.gameState.state().localUserId);
  readonly activeName = computed<string | undefined>(() => getActivePlayer(this.gameState.state())?.username ?? '');

  readonly localPlayer = computed<PlayerState | undefined>(() =>
  {
    const id = this.localUserId();
    return id === null ? undefined : this.gameState.state().players.get(id);
  });

  readonly inventoryCapacity = computed(() => this.gameState.state().inventoryCapacity);

  readonly localInventory = computed(() => this.localPlayer()?.inventory ?? EMPTY_INVENTORY);
  readonly localTreasure = computed(() => this.localPlayer()?.treasure ?? 0);

  readonly isMine = computed<boolean>(() =>
  {
    const state = this.gameState.state();
    return state.localUserId !== null && state.activeUserId === state.localUserId;
  });

  readonly turnNumber = computed<number>(() => this.gameState.state().turnNumber);
  readonly movesRemaining = computed<number>(() => this.gameState.state().movesRemaining);
  readonly awaitingAttack = computed<boolean>(() => this.gameState.state().turnState === 'awaiting_attack');

  readonly leaderIds = computed<Set<number>>(() =>
  {
    const players = this.players();
    const best = Math.max(0, ...players.map(p => p.treasure));

    if (best === 0)
      return new Set<number>();

    return new Set(players.filter(p => p.treasure === best).map(p => p.userId));
  });

  readonly openUserId = signal<number | null>(null);

  toggleInventory(userId: number)
  {
    this.openUserId.set(this.openUserId() === userId || userId === this.localUserId() ? null : userId);
  }

  colorOf(id: number): string
  {
    return this.colors.of(id);
  }

  @HostListener('document:keydown.escape')
  onEscape(): void
  {
    this.openUserId.set(null);
  }

  @HostListener('document:pointerdown', ['$event'])
  onDocumentPointerDown(event: PointerEvent)
  {
    if (this.openUserId() === null)
      return;

    if (event.target instanceof Element && event.target.closest('.player-slot'))
      return;

    this.openUserId.set(null);
  }
}
