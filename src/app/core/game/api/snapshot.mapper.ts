import { posKey } from "../models/common.model";
import { GameState, PlayerState } from "../models/game-state.model";
import { StateSnapshotDto } from "./game-api.dto";

export function toGameState(dto: StateSnapshotDto): GameState
{
  return {
    sessionId: dto.sessionId,
    version: dto.version,
    status: dto.status,
    localUserId: dto.localUserId,
    activeUserId: dto.activeUserId,
    turnOrder: dto.turnOrder,
    turnState: dto.turnState,
    movesRemaining: dto.movesRemaining,
    turnNumber: dto.turnNumber,
    inventoryCapacity: dto.inventoryCapacity,
    pendingItem: dto.pendingItem,
    players: new Map(dto.players.map(p => [p.userId, {
      userId: p.userId,
      username: p.username,
      position: p.position,
      health: p.health,
      maxHealth: p.maxHealth ?? 5,
      treasure: p.treasure ?? 0,
      inventory: p.inventory
    } satisfies PlayerState] as const)),
    tiles: new Map(dto.tiles.map(t => [posKey(t.position), t] as const)),
  };
}
