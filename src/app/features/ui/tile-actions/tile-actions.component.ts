import { Component, computed, effect, inject, signal } from '@angular/core';
import { Item } from '../../../core/game/models/item.model';
import { LootChoiceComponent } from '../loot-choice/loot-choice.component';
import { itemIcon } from '../../game/item-icon';
import { GameStateService } from '../../../core/game/game-state.service';
import { CombatPresentationService } from '../../../core/game/combat-presentation.service';
import { InventoryGroup, inventoryGroupOf } from '../../../core/game/models/inventory.model';
import { GameState, getActivePlayer } from '../../../core/game/models/game-state.model';
import { GameActionsService } from '../../../core/game/game-actions.service';
import { TranslocoPipe } from '@jsverse/transloco';
import { ItemLabelComponent } from '../item-label/item-label.component';
import { IconComponent } from '../../game/icons/icon.component';

type PickupDialog =
{
  item: Item,
  group: InventoryGroup,
  groupItems: readonly Item[]
}

@Component({
  selector: 'app-tile-actions',
  imports: [LootChoiceComponent, TranslocoPipe, ItemLabelComponent, IconComponent],
  templateUrl: './tile-actions.component.html',
  styleUrl: './tile-actions.component.scss',
})
export class TileActionsComponent
{
  private readonly gameState = inject(GameStateService);
  private readonly presentation = inject(CombatPresentationService);
  private readonly actions = inject(GameActionsService);

  protected readonly itemIcon = itemIcon;

  private readonly pickupDialogOpen = signal(false);

  readonly canAct = computed<boolean>(() =>
  {
    const state = this.gameState.state();
    const pending = this.gameState.pending();
    const phase = this.presentation.phase();

    return state.status === 'active' && state.activeUserId === state.localUserId && state.localUserId !== null && pending === null && phase === 'idle';
  });

  private groupItemOf = (item: Item, state: GameState) : { group: InventoryGroup, items: readonly Item[]; full: boolean } | null =>
  {
    const inventoryGroup = inventoryGroupOf(item);

    if (inventoryGroup === null)
      return null;

    const activePlayer = getActivePlayer(state);

    if (activePlayer === undefined)
      return null;

    const items: readonly Item[] = activePlayer.inventory[inventoryGroup];
    const capacity = state.inventoryCapacity[inventoryGroup];

    return {
      group: inventoryGroup,
      items: activePlayer.inventory[inventoryGroup],
      full: items.length >= capacity
    };
  };

  readonly lootChoice = computed<PickupDialog | null>(() =>
  {
    const state = this.gameState.state();
    const item = state.pendingItem;

    if (!this.canAct() || state.turnState !== 'awaiting_loot_choice' || item === null)
      return null;

    const groupItems = this.groupItemOf(item, state);

    if (groupItems == null)
      return null;

    return { item, group: groupItems.group, groupItems: groupItems.items } satisfies PickupDialog;
  });

  readonly pickupItem = computed<Item | null>(() =>
  {
    const state = this.gameState.state();
    const token = this.gameState.localToken();

    if (!this.canAct() || state.turnState !== 'normal' || token === null || token.type !== 'item')
      return null;

    return token.item;
  });

  readonly canOpenChest = computed<boolean>(() =>
  {
    const state = this.gameState.state();
    const token = this.gameState.localToken();

    if (!this.canAct() || state.turnState !== 'normal' || !(token?.type === 'treasure'))
      return false;

    return (getActivePlayer(state)?.inventory.keys.length ?? 0) > 0;
  });

  readonly pickupDialog = computed<PickupDialog | null>(() =>
  {
    const item = this.pickupItem();

    if (!this.pickupDialogOpen() || item === null)
      return null;

    const info = this.groupItemOf(item, this.gameState.state());

    return info ? { item, group: info.group, groupItems: info.items } satisfies PickupDialog : null;
  });

  constructor()
  {
    effect(() =>
    {
      if (this.pickupItem() === null)
        this.pickupDialogOpen.set(false);
    });
  }

  onPickup = () =>
  {
    const state = this.gameState.state();
    const item = this.pickupItem();

    if (item === null)
      return;

    const info = this.groupItemOf(item, state);

    if (info === null)
      return;

    if (info.full)
    {
      this.pickupDialogOpen.set(true);
      return;
    }

    this.actions.pickup();
  };

  onPickupKeep = (itemIndex: number) =>
  {
    const dialog = this.pickupDialog();
    if (dialog === null)
      return;

    this.actions.pickup(
    {
      type: dialog.group,
      index: itemIndex
    });

    this.pickupDialogOpen.set(false);
  };

  closePickupDialog = () =>
  {
    this.pickupDialogOpen.set(false);
  };

  onLootKeep = (itemIndex: number) =>
  {
    const choice = this.lootChoice();

    if (choice === null)
      return;

    this.actions.resolveLoot(
    {
      keepNew: true,
      discard: {
        type: choice.group,
        index: itemIndex
      }
    })
  };

  onLootLeave = () =>
  {
    if (this.lootChoice() === null)
      return;

    this.actions.resolveLoot({ keepNew: false });
  };

  onOpenChest = () =>
  {
    if (!this.canOpenChest())
      return;

    this.actions.openChest();
  };
}
