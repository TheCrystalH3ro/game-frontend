import { Item } from "./item.model";

export type EmptyToken =
{
  type: "empty";
};

export type ItemToken =
{
  type: "item";
  item: Item;
};

export type MonsterToken =
{
  type: "monster";
  strength: number;
  monsterType?: string;
};

export type TreasureToken =
{
  type: "treasure";
}

export type Token = (EmptyToken | ItemToken | MonsterToken | TreasureToken);

