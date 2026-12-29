import { Position } from "./common.model";
import { Inventory, InventoryCapacity } from "./inventory.model";
import { Item } from "./item.model";
import { Tile } from "./tile.model";
import { Token } from "./token.model";

export type PlacedTile =
{
  position: Position;
  tile: Tile;
  token: Token | null;
};

export type PlayerState =
{
  userId: number;
  username: string;
  position: Position;
  health: number;
  maxHealth: number;
  treasure: number;
  inventory: Inventory,
};

export type TurnState = 'normal' | 'awaiting_attack' | 'awaiting_loot_choice';

export type GameStatus = 'active' | 'finished';

export type GameState =
{
  sessionId: number | null;
  version: number;
  status: GameStatus;
  localUserId: number | null;
  activeUserId: number | null;
  turnState: TurnState;
  movesRemaining: number;
  turnNumber: number;
  tiles: Map<string, PlacedTile>;
  players: Map<number, PlayerState>;
  turnOrder: number[];
  inventoryCapacity: InventoryCapacity;
  pendingItem: Item | null;
};

export function getActivePlayer(gameState : GameState) : PlayerState | undefined
{
  const activePlayer = gameState.activeUserId;

    if (activePlayer === null)
      return undefined;

    return gameState.players.get(activePlayer);
}
