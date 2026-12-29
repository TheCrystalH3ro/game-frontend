import { CombatResult, DiceRoll } from "./combat.model";
import { CommandKind, RejectReason } from "./commands.model";
import { Position } from "./common.model";
import { TurnState } from "./game-state.model";
import { Inventory } from "./inventory.model";
import { Item } from "./item.model";
import { Tile } from "./tile.model";
import { Token } from "./token.model";

type EventBase = { sessionId: number; commandId: string };
type VersionedEventBase = EventBase & { version: number };

export type Loot =
{
  item: Item;
  outcome: 'added' | 'choice_required';
};

export type CommandRejectedEvent = EventBase &
{
  eventType: 'CommandRejected';
  userId: number;
  command: CommandKind;
  reason: RejectReason;
};

export type PlayerMovedEvent = VersionedEventBase &
{
  eventType: 'PlayerMoved';
  userId: number;
  position: Position;
  turnState: TurnState;
  movesRemaining: number;
  tilePlaced: Tile | null;
  tokenPlaced: Token | null;
};

export type DiceRollEvent = VersionedEventBase &
{
  eventType: 'DiceRoll';
  userId: number;
  rolls: DiceRoll;
};

export type CombatResultEvent = VersionedEventBase &
{
  eventType: 'CombatResult';
  userId: number;
  result: CombatResult;
  heroHealth: number;
  newPosition: Position | null;
  turnState: TurnState;
  loot: Loot | null;
};

export type TurnChangedEvent = VersionedEventBase &
{
  eventType: 'TurnChanged';
  activeUserId: number;
  movesRemaining: number;
  turnNumber: number;
  turnState: TurnState;
};

export type InventoryChangedEvent = VersionedEventBase &
{
  eventType: 'InventoryChanged';
  userId: number;
  inventory: Inventory;
  treasure: number;
};

export type TokenChangedEvent = VersionedEventBase &
{
  eventType: 'TokenChanged';
  position: Position;
  token: Token | null;
};

export type VersionedGameEvent =
  | PlayerMovedEvent | DiceRollEvent | CombatResultEvent | TurnChangedEvent | InventoryChangedEvent | TokenChangedEvent;

export type GameEvent = VersionedGameEvent | CommandRejectedEvent;
