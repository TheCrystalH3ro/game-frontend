import { Component, computed, input } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { Item } from '../../../core/game/models/item.model';

@Component({
  selector: 'app-item-label',
  imports: [TranslocoPipe],
  templateUrl: './item-label.component.html',
  styleUrl: './item-label.component.scss',
})
export class ItemLabelComponent
{
  readonly item = input.required<Item>();

  protected readonly key = computed(() => `game.item.${this.item().type}`);

  protected readonly params = computed(() =>
  {
    const item = this.item();
    switch (item.type)
    {
      case 'weapon':
        return { bonus: item.bonus };
      case 'treasure':
        return { value: item.value };
      default:
        return {};
    }
  });
}
