import { Component, input, output } from '@angular/core';
import { Item } from '../../../core/game/models/item.model';
import { itemIcon } from '../../game/item-icon';
import { TranslocoPipe } from '@jsverse/transloco';
import { ItemLabelComponent } from '../item-label/item-label.component';
import { IconComponent } from '../../game/icons/icon.component';

@Component({
  selector: 'app-loot-choice',
  imports: [TranslocoPipe, ItemLabelComponent, IconComponent],
  templateUrl: './loot-choice.component.html',
  styleUrl: './loot-choice.component.scss',
})
export class LootChoiceComponent
{
  readonly item = input.required<Item>();
  readonly groupItems = input.required<readonly Item[]>();
  readonly leaveKey = input('game.loot.leave');

  readonly keep = output<number>();
  readonly leave = output<void>();

  protected readonly itemIcon = itemIcon;
}
