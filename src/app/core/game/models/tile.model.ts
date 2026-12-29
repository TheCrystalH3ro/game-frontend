export type Direction = 'North' | 'East' | 'South' | 'West';

type RoomTile =
{
  type: 'room';
}

type TunnelTile =
{
  type: 'tunnel';
}

export type Tile =
{
  exits: Direction[]
} & (RoomTile | TunnelTile)
