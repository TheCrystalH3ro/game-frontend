import { Position } from "./common.model";
import { Direction } from "./tile.model";

export type CommandPhase = 'sending' | 'awaiting-event';

type PendingBase =
{
  commandId: string;
  userId: number;
  phase: CommandPhase;
};

export type PendingMove =
PendingBase &
{
  kind: 'move';
  direction: Direction;
  target: Position;
  expectsNewTile: boolean;
};

export type PendingAttack =
PendingBase &
{
  kind: 'attack';
};

export type PendingResolveLoot =
PendingBase &
{
  kind: 'resolve_loot';
};

export type PendingPickup =
PendingBase &
{
  kind: 'pickup';
};

export type PendingOpenChest =
PendingBase &
{
  kind: 'open_chest';
};

export type PendingCommand = PendingMove | PendingAttack | PendingResolveLoot | PendingPickup | PendingOpenChest;

export type CommandKind = PendingCommand['kind'];

export type RejectReason =
  | 'not_your_turn'
  | 'awaiting_attack'
  | 'not_awaiting_attack'
  | 'awaiting_loot_choice'
  | 'not_awaiting_loot_choice'
  | 'game_finished'
  | 'movement_blocked'
  | 'inventory_full'
  | 'invalid_discard'
  | 'nothing_to_pick_up'
  | 'no_chest'
  | 'no_key';
