import { Position, posKey } from "../models/common.model";
import { GameState } from "../models/game-state.model";
import { MovementStrategy, MoveOption } from './movement-strategy';
import { applyDirection, OPPOSITE_DIRECTION } from "./direction.util";

export class NormalMovementStrategy implements MovementStrategy
{
  getAvailableMoves(state: GameState, from: Position): MoveOption[]
  {
    const moveOptions : MoveOption[] = [];

    const tileKey = posKey(from);
    const currentTile = state.tiles.get(tileKey);

    if (currentTile == undefined)
      return moveOptions;

    for (const exit of currentTile.tile.exits)
    {
      const targetPos = applyDirection(from, exit);
      const destKey = posKey(targetPos);

      const targetTileExists = state.tiles.has(destKey);

      if (targetTileExists === false)
      {
        moveOptions.push({ direction: exit, target: targetPos, targetTileExists: false});
        continue;
      }

      const targetTile = state.tiles.get(destKey);

      if (targetTile?.tile.exits.includes(OPPOSITE_DIRECTION[exit]))
        moveOptions.push({ direction: exit, target: targetPos, targetTileExists: true});
    }

    return moveOptions;
  }
}
