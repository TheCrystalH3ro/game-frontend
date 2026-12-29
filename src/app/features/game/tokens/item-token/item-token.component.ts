import { Component, computed, input } from '@angular/core';
import { Item } from '../../../../core/game/models/item.model';
import { itemIcon } from '../../item-icon';
import { IconComponent, IconName } from '../../icons/icon.component';

@Component({
  selector: 'app-item-token',
  imports: [IconComponent],
  templateUrl: './item-token.component.html',
  styleUrl: './item-token.component.scss',
})
export class ItemTokenComponent
{
  readonly item = input.required<Item>();
  readonly icon = computed<IconName>(() => itemIcon(this.item()));
}
