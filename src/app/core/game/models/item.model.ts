export type Weapon =
{
  type: 'weapon',
  bonus: number
};

export type Treasure =
{
  type: 'treasure',
  value: number
};

export type Key =
{
  type: 'key'
};

export type Scroll = (DamageScroll | HealthScroll);

export type DamageScroll =
{
  type: 'scroll-damage';
};

export type HealthScroll =
{
  type: 'scroll-health';
};

export type Item = {
  type: string;
} & (Weapon | Treasure | Key | Scroll);
