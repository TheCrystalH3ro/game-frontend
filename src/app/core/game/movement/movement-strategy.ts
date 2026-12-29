import { Direction } from '../models/tile.model';
import { Position } from '../models/common.model';
import { GameState } from '../models/game-state.model';

export interface MoveOption
{
  direction: Direction;
  target: Position;
  targetTileExists: boolean;
}

export interface MovementStrategy
{
  getAvailableMoves(state: GameState, from: Position): MoveOption[];
}
