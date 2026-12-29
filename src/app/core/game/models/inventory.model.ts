import { Item, Key, Scroll, Weapon } from "./item.model";

export type InventoryGroup = 'weapons' | 'scrolls' | 'keys';

export type Inventory =
{
  weapons: Weapon[];
  scrolls: Scroll[];
  keys: Key[];
};

export type InventoryCapacity = Record<InventoryGroup, number>;

export type ItemSlot =
{
  type: InventoryGroup;
  index: number;
}

export const INVENTORY_GROUPS: readonly InventoryGroup[] = ['weapons', 'scrolls', 'keys'];

export const EMPTY_INVENTORY: Inventory =
{
  weapons: [],
  scrolls: [],
  keys: []
};

export function inventoryGroupOf(item: Item): InventoryGroup | null
{
  switch (item.type)
  {
    case 'weapon':
      return 'weapons';
    case 'scroll-damage':
    case 'scroll-health':
      return 'scrolls';
    case 'key':
      return 'keys';
    case 'treasure':
      return null;
    default: {
      const _exhaustive: never = item;
      return _exhaustive;
    }
  }
}
