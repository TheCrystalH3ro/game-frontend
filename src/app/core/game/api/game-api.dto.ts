import { Position } from "../models/common.model";
import { GameStatus, TurnState } from "../models/game-state.model";
import { Inventory, InventoryCapacity } from '../models/inventory.model';
import { Item } from "../models/item.model";
import { Tile } from "../models/tile.model";
import { Token } from "../models/token.model";

export type PlayerDto =
{
  userId: number;
  username: string;
  position: Position;
  health: number;
  maxHealth?: number;
  inventory: Inventory;
  treasure?: number;
}

export type StateSnapshotDto =
{
  sessionId: number;
  localUserId: number;
  version: number;
  status: GameStatus;
  activeUserId: number | null;
  turnState: TurnState;
  movesRemaining: number;
  turnNumber: number;
  players: PlayerDto[];
  tiles: { position: Position; tile: Tile; token: Token | null }[];
  turnOrder: number[];
  inventoryCapacity: InventoryCapacity;
  pendingItem: Item | null;
};

export type SubscribeResponse = { status: string; token: string; hubUrl: string; topics: string[] };
export type CommandAccepted = { status: string; commandId: string };
