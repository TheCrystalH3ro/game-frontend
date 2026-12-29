export type Position =
{
  x: number;
  y: number;
};

export interface GridBounds
{
  minX: number;
  minY: number;
  maxX: number;
  maxY: number;
}

export interface PixelRect
{
  left: number;
  right: number;
  top: number;
  bottom: number;
}

export const CELL_STEP = 74;
export const PAN_MARGIN = 50;

export function posKey(p: Position) : string
{
  return `X${p.x}Y${p.y}`;
}

export function toPixelOffset(pos: Position) : Position
{
  return { x: pos.x * CELL_STEP, y: -pos.y * CELL_STEP };
}

export function toContentRect(b: GridBounds) : PixelRect
{
  return {
    left: b.minX * CELL_STEP,
    right: (b.maxX + 1) * CELL_STEP,
    top: -b.maxY * CELL_STEP,
    bottom: (-b.minY + 1) * CELL_STEP
  }
}
