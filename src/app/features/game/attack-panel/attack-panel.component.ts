import { Component, computed, input, output } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { monsterKindOf } from '../monsters/monster-kind';
import { MonsterSpriteComponent } from '../monsters/monster-sprite/monster-sprite.component';
import { IconComponent } from '../icons/icon.component';

@Component({
  selector: 'app-attack-panel',
  imports: [TranslocoPipe, MonsterSpriteComponent, IconComponent],
  templateUrl: './attack-panel.component.html',
  styleUrl: './attack-panel.component.scss',
})
export class AttackPanelComponent
{
  readonly visible = input<boolean>(false);
  readonly monsterStrength = input<number>();
  readonly monsterType = input<string>();

  readonly attack = output<void>();

  protected readonly kind = computed(() => monsterKindOf(this.monsterType()));
}
