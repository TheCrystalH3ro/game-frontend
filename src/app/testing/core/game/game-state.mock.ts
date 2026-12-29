import { posKey } from "../../../core/game/models/common.model";
import { GameState, PlacedTile, PlayerState } from "../../../core/game/models/game-state.model";

export function createMockGameState() : GameState
{
  return {
    sessionId: 1,
    version: 1,
    status: 'active',
    localUserId: 1,
    activeUserId: 1,
    turnState: 'normal',
    movesRemaining: 4,
    turnNumber: 1,
    turnOrder: [1],
    inventoryCapacity: {
      weapons: 2,
      scrolls: 2,
      keys: 1,
    },
    pendingItem: null,
    tiles: new Map([
      [posKey({ x: 0, y: 0 }), {
        position: { x: 0, y: 0 },
        tile: { type: 'room', exits: ['North', 'East'] },
        token: null
      } satisfies PlacedTile],
      [posKey({x: 0, y: 1}), {
        position: { x: 0, y: 1 },
        tile: { type: 'room', exits: ['South', 'East'] },
        token: { type: 'treasure' }
      } satisfies PlacedTile],
      [posKey({x: 1, y: 0}), {
        position: { x: 1, y: 0 },
        tile: { type: 'room', exits: ['West', 'South', 'North'] },
        token: { type: 'monster', strength: 10 }
      } satisfies PlacedTile],
      [posKey({x: 1, y: 1}), {
        position: { x: 1, y: 1 },
        tile: { type: 'tunnel', exits: ['West', 'North', 'East'] },
        token: null
      } satisfies PlacedTile]
    ]),
    players: new Map([
      [1, { userId: 1, username: "alice", health: 5, maxHealth: 5, position: { x: 0, y: 0 }, inventory: { weapons: [], scrolls: [], keys: [] }, treasure: 0 } satisfies PlayerState],
    ]),
  } satisfies GameState;
}
