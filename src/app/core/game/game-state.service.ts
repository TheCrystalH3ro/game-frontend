import { computed, Injectable, signal } from '@angular/core';
import { GameState, getActivePlayer, PlacedTile } from './models/game-state.model';
import { CombatResultEvent, CommandRejectedEvent, DiceRollEvent, InventoryChangedEvent, PlayerMovedEvent, TokenChangedEvent, TurnChangedEvent, VersionedGameEvent } from './models/events.model';
import { posKey, Position } from './models/common.model';
import { CommandKind, PendingCommand } from './models/commands.model';
import { MonsterToken, Token } from './models/token.model';

const TERMINAL_EVENT: Record<CommandKind, VersionedGameEvent['eventType']> =
{
  move: 'PlayerMoved',
  attack: 'CombatResult',
  resolve_loot: 'TurnChanged',
  pickup: 'TurnChanged',
  open_chest: 'TurnChanged'
}

const initialState: GameState = {
  sessionId: null,
  version: 0,
  status: 'active',
  localUserId: null,
  activeUserId: null,
  turnState: 'normal',
  movesRemaining: 0,
  turnNumber: 0,
  tiles: new Map(),
  players: new Map(),
  turnOrder: [],
  inventoryCapacity: {
    weapons: 0,
    scrolls: 0,
    keys: 0
  },
  pendingItem: null
};

@Injectable({
  providedIn: 'root',
})
export class GameStateService
{
  private confirmedStateSig = signal<GameState>(structuredClone(initialState));

  private pendingSig = signal<PendingCommand | null>(null);
  private lastRejectionSig = signal<{ reason: string; at: number } | null>(null);

  readonly pending = this.pendingSig.asReadonly();
  readonly lastRejection = this.lastRejectionSig.asReadonly();

  readonly version = computed(() => this.confirmedStateSig().version);

  readonly pendingPlaceholder = computed<Position | null>(() =>
  {
    const p = this.pendingSig();
    return p?.kind === 'move' && p.expectsNewTile ? p.target : null;
  });

  readonly state = computed(() =>
  {
    const confirmed = this.confirmedStateSig();
    const prediction = this.pendingSig();

    if (prediction?.kind !== 'move')
      return confirmed;

    let players = confirmed.players;

    if (!prediction.expectsNewTile)
    {
      const current = confirmed.players.get(prediction.userId);

      if (!current)
        return confirmed;

      players = new Map(confirmed.players);
      players.set(prediction.userId, { ...current, position: prediction.target });
    }

    return {
      ...confirmed,
      players,
      movesRemaining: Math.max(0, confirmed.movesRemaining - 1)
    } satisfies GameState;
  });

  readonly getActiveMonster = computed<MonsterToken | null>(() =>
  {
    const state = this.state();

    const activePlayer = getActivePlayer(state);

    if (!activePlayer)
      return null;

    const pos = posKey(activePlayer.position);

    const tile = state.tiles.get(pos);

    if (!tile)
      return null;

    const token = tile.token;

    if (token == null || token.type != 'monster')
      return null;

    return token;
  });

  readonly localToken = computed<Token | null>(() =>
  {
    const state = this.state();
    const player = state.localUserId === null ? undefined : state.players.get(state.localUserId);
    return player ? state.tiles.get(posKey(player.position))?.token ?? null : null;
  });

  protected setStateForExtension(state: GameState) : void
  {
    this.confirmedStateSig.set(state);
  }

  loadSnapshot(state: GameState): void
  {
    this.confirmedStateSig.set(state);
  }

  beginPending(cmd: PendingCommand) : void
  {
    this.pendingSig.set(cmd);
  }

  markAwaitingEvent(commandId: string): void
  {
    this.pendingSig.update(p => (p && p.commandId === commandId ? { ...p, phase: 'awaiting-event' } : p));
  }

  clearPending(commandId: string) : void
  {
    this.pendingSig.update(p => (p && p.commandId === commandId ? null : p));
  }

  reportRejection(reason: string): void
  {
    this.lastRejectionSig.set({ reason, at: Date.now() });
  }

  applyCommandRejected(event: CommandRejectedEvent): boolean
  {
    const p = this.pendingSig();

    if (!p || p.commandId !== event.commandId)
      return false;

    this.pendingSig.set(null);
    this.reportRejection(event.reason);

    return true;
  }

  private resolvePending(event: VersionedGameEvent): void
  {
    const pending = this.pendingSig();

    if (!pending || event.commandId !== pending.commandId)
      return;

    if (event.eventType !== TERMINAL_EVENT[pending.kind])
      return;

    if (pending.kind === 'move' && event.eventType === 'PlayerMoved')
    {
      const mismatch = !pending.expectsNewTile && (pending.target.x !== event.position.x || pending.target.y !== event.position.y);

      if (mismatch)
        console.warn('Predikcia pohybu nesedí so serverom', { pending, event });
    }

    this.pendingSig.set(null);
  }

  applyEvent(event: VersionedGameEvent): void
  {
    switch (event.eventType)
    {
      case 'PlayerMoved':
        this.applyPlayerMoved(event);
        break;
      case 'DiceRoll':
        this.applyDiceRoll(event);
        break;
      case 'CombatResult':
        this.applyCombatResult(event);
        break;
      case 'TurnChanged':
        this.applyTurnChanged(event);
        break;
      case 'InventoryChanged':
        this.applyInventoryChanged(event);
        break;
      case 'TokenChanged':
        this.applyTokenChanged(event);
        break;
      default: {
        const _exhaustive: never = event;
        return _exhaustive;
      }
    }

    this.confirmedStateSig.update(s => ({ ...s, version: event.version }));
    this.resolvePending(event);
  }

  private applyPlayerMoved(event: PlayerMovedEvent) : void
  {
    this.confirmedStateSig.update(s =>
    {
      const player = s.players.get(event.userId);

      if (player == null)
        throw new Error("Player not found");

      const key = posKey(event.position);

      const tiles = new Map(s.tiles);

      if (event.tilePlaced !== null)
      {
        tiles.set(key, {
          position: event.position,
          tile: event.tilePlaced,
          token: event.tokenPlaced
        } satisfies PlacedTile);
      }

      const players = new Map(s.players);

      players.set(event.userId, {
        ...player,
        position: event.position
      });

      const rolledOver = event.movesRemaining > s.movesRemaining;

      return { ...s, tiles, players, turnState: event.turnState, movesRemaining: rolledOver ? 0 : event.movesRemaining } satisfies GameState;
    });
  }

  private applyDiceRoll(event: DiceRollEvent) : void
  {
  }

  private applyCombatResult(event: CombatResultEvent) : void
  {
    this.confirmedStateSig.update(s =>
    {
      const player = s.players.get(event.userId);

        if (!player)
          throw new Error("Player not found");

      const players = new Map(s.players);
      players.set(event.userId, {
        ...player,
        health: event.heroHealth,
        position: event.newPosition ?? player.position
      });

      return {...s, players, turnState: event.turnState, pendingItem: event.loot?.outcome === 'choice_required' ? event.loot.item : null} satisfies GameState;
    });
  }

  private applyTurnChanged(event: TurnChangedEvent) : void
  {
    this.confirmedStateSig.update(s => (
    {
      ...s,
      activeUserId: event.activeUserId,
      movesRemaining: event.movesRemaining,
      turnNumber: event.turnNumber,
      turnState: event.turnState,
      pendingItem: null,
    } satisfies GameState));
  }

  private applyInventoryChanged(event: InventoryChangedEvent): void
  {
    this.confirmedStateSig.update(s =>
    {
      const player = s.players.get(event.userId);

      if (!player)
        throw new Error('Player not found');

      const players = new Map(s.players);

      players.set(event.userId, { ...player, inventory: event.inventory, treasure: event.treasure });
      return { ...s, players } satisfies GameState;
    });
  }

  private applyTokenChanged(event: TokenChangedEvent): void
  {
    this.confirmedStateSig.update(s =>
    {
      const key = posKey(event.position);
      const placed = s.tiles.get(key);

      if (!placed)
        throw new Error('Tile not found');

      const tiles = new Map(s.tiles);

      tiles.set(key, { ...placed, token: event.token });

      return { ...s, tiles } satisfies GameState;
    });
  }
}
