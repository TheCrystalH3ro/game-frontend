import { Component, computed, input } from '@angular/core';
import { monsterKindOf } from '../../monsters/monster-kind';
import { MonsterSpriteComponent } from '../../monsters/monster-sprite/monster-sprite.component';

@Component({
  selector: 'app-monster-token',
  imports: [MonsterSpriteComponent],
  templateUrl: './monster-token.component.html',
  styleUrl: './monster-token.component.scss',
})
export class MonsterTokenComponent
{
  readonly strength = input.required<number>();
  readonly monsterType = input<string>();

  protected readonly kind = computed(() => monsterKindOf(this.monsterType()));
}
