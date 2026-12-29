import { NgComponentOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { MonsterKind } from '../monster-kind';
import { MONSTER_SPRITES } from '../monster-sprites';

@Component({
  selector: 'app-monster-sprite',
  imports: [NgComponentOutlet],
  template: '<ng-container [ngComponentOutlet]="sprite()" />',
  styleUrl: './monster-sprite.component.scss',
})
export class MonsterSpriteComponent
{
  readonly kind = input.required<MonsterKind>();

  protected readonly sprite = computed(() => MONSTER_SPRITES[this.kind()]);
}
