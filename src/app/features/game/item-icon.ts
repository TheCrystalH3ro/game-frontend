import { Item } from "../../core/game/models/item.model";
import { IconName } from "./icons/icon.component";

export function itemIcon(item: Item): IconName
{
  switch (item.type)
  {
    case 'weapon':
      return 'weapon';
    case 'key':
      return 'key';
    case 'treasure':
      return 'coin';
    case 'scroll-damage':
      return 'scroll-damage';
    case 'scroll-health':
      return 'scroll-health';
    default: {
      const _exhaustive: never = item;
      return _exhaustive;
    }
  }
}
