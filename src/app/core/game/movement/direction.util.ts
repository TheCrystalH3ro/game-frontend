import { Position } from "../models/common.model";
import { Direction } from "../models/tile.model";

const DIRECTION_DELTAS: Record<Direction, Position> =
{
  North: { x: 0, y: 1 },
  South: { x: 0, y: -1 },
  East: { x: 1, y: 0 },
  West: { x: -1, y: 0 }
}

export function applyDirection(pos: Position, direction: Direction) : Position
{
  const delta = DIRECTION_DELTAS[direction];

  return { x: pos.x + delta.x, y: pos.y + delta.y };
}

export const ALL_DIRECTIONS: Direction[] = ['North', 'East', 'South', 'West'];

export const OPPOSITE_DIRECTION: Record<Direction, Direction> =
{
  North: 'South',
  South: 'North',
  East: 'West',
  West: 'East',
};
