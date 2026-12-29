import { Component, computed, inject, viewChild } from '@angular/core';
import { GameState, getActivePlayer, PlacedTile, PlayerState } from '../../../core/game/models/game-state.model';
import { TileComponent } from '../tile/tile.component';
import { CharacterComponent } from '../character/character.component';
import { GameStateService } from '../../../core/game/game-state.service';
import { MovementStrategy, MoveOption } from '../../../core/game/movement/movement-strategy';
import { NormalMovementStrategy } from '../../../core/game/movement/normal-movement-strategy';
import { MoveTargetComponent } from '../move-target/move-target.component';
import { PanZoomDirective } from '../../../shared/pan-zoom/pan-zoom.directive';
import { CELL_STEP, GridBounds, Position, toContentRect, toPixelOffset } from '../../../core/game/models/common.model';
import { GameActionsService } from '../../../core/game/game-actions.service';
import { PendingTileComponent } from '../pending-tile/pending-tile.component';
import { CombatPresentationService } from '../../../core/game/combat-presentation.service';
import { PlayerColorsService } from '../player-colors.service';
import { TranslocoPipe } from '@jsverse/transloco';
import { IconComponent } from '../icons/icon.component';

@Component({
  selector: 'app-dungeon-grid',
  imports: [TileComponent, CharacterComponent, MoveTargetComponent, PendingTileComponent, PanZoomDirective, TranslocoPipe, IconComponent],
  templateUrl: './dungeon-grid.component.html',
  styleUrl: './dungeon-grid.component.scss',
})
export class DungeonGridComponent
{
  private readonly gameState = inject(GameStateService);
  private readonly actions = inject(GameActionsService);
  private readonly presentation = inject(CombatPresentationService);
  protected readonly colors = inject(PlayerColorsService);
  private readonly movementStrategy: MovementStrategy = new NormalMovementStrategy();

  private panZoom = viewChild(PanZoomDirective);

  protected readonly toPixelOffset = toPixelOffset;

  tiles = computed<PlacedTile[]>(() => [...this.gameState.state().tiles.values()]);
  players = computed<PlayerState[]>(() =>
    [...this.gameState.state().players.values()]
  );

  activePlayerId = computed<number | null>(() => getActivePlayer(this.gameState.state())?.userId ?? null);

  placeholder = computed<Position | null>(() => this.gameState.pendingPlaceholder());

  localPlayerPixelOffset = computed<Position | null>(() =>
  {
    const state = this.gameState.state();
    const id = state.localUserId;

    const pos = id !== null ? state.players.get(id)?.position : null;

    if (!pos)
      return null;

    const offset = toPixelOffset(pos);

    return {
      x: offset.x + (CELL_STEP / 2),
      y: offset.y + (CELL_STEP / 2)
    }
  });

  bounds = computed<GridBounds>(() =>
  {
    const placeholder = this.gameState.pendingPlaceholder();

    const positions = [
      ...this.tiles().map(t => t.position),
      ...this.players().map(p => p.position),
      ...this.availableMoves().map(m => m.target),
      ...(placeholder ? [placeholder] : [])
    ];

    if (positions.length === 0) {
      return { minX: 0, minY: 0, maxX: 0, maxY: 0 };
    }

    const xs = positions.map(p => p.x);
    const ys = positions.map(p => p.y);

    return {
      minX: Math.min(...xs),
      minY: Math.min(...ys),
      maxX: Math.max(...xs),
      maxY: Math.max(...ys),
    };
  });

  contentRect = computed(() => toContentRect(this.bounds()));

  private canMove = (state: GameState) : boolean =>
  {
    if (state.status !== 'active')
      return false;

    if (state.turnState !== 'normal')
      return false;

    if (state.movesRemaining <= 0)
      return false;

    if (state.activeUserId !== state.localUserId || state.localUserId === null)
      return false;

    return true;
  }

  availableMoves = computed(() =>
  {
    if (this.gameState.pending() !== null)
      return [];

    if (this.presentation.phase() !== 'idle')
      return [];

    const state = this.gameState.state();

    const player = getActivePlayer(state);

    if (player == undefined)
      return [];

    if (!this.canMove(state))
      return [];

    return this.movementStrategy.getAvailableMoves(state, player.position);
  });

  centerOnLocalPlayer(): void
  {
    const focus = this.localPlayerPixelOffset();

    if (focus)
      this.panZoom()?.centerOn(focus);
  }

  onMoveTargetClick(move: MoveOption) : void
  {
    this.actions.move(move);
  }
}
