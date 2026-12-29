import { Component, computed, input } from '@angular/core';
import { Item } from '../../../core/game/models/item.model';
import { itemIcon } from '../../game/item-icon';
import { Inventory, INVENTORY_GROUPS, InventoryCapacity } from '../../../core/game/models/inventory.model';
import { TranslocoPipe } from '@jsverse/transloco';
import { IconComponent } from '../../game/icons/icon.component';

@Component({
  selector: 'app-inventory-bar',
  imports: [TranslocoPipe, IconComponent],
  templateUrl: './inventory-bar.component.html',
  styleUrl: './inventory-bar.component.scss',
})
export class InventoryBarComponent
{
  readonly inventory = input.required<Inventory>();
  readonly capacity = input.required<InventoryCapacity>();
  readonly treasure = input<number>(0);

  protected readonly itemIcon = itemIcon;

  readonly groups = computed(() => INVENTORY_GROUPS.map(key =>
  {
    const items: readonly Item[] = this.inventory()[key];
    const size = Math.max(this.capacity()[key], items.length);
    return { key, slots: Array.from({ length: size }, (_, i) => items[i] ?? null) };
  }));
}
