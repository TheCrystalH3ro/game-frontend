import { Component, Input } from '@angular/core';
import { Direction, Tile } from '../../../core/game/models/tile.model';
import { Token } from '../../../core/game/models/token.model';
import { TreasureTokenComponent } from '../tokens/treasure-token/treasure-token.component';
import { ItemTokenComponent } from '../tokens/item-token/item-token.component';
import { MonsterTokenComponent } from '../tokens/monster-token/monster-token.component';

@Component({
  selector: 'app-tile',
  imports: [MonsterTokenComponent, ItemTokenComponent, TreasureTokenComponent],
  templateUrl: './tile.component.html',
  styleUrl: './tile.component.scss',
})
export class TileComponent
{
  @Input({ required: true }) tile!: Tile;
  @Input() token : Token | null = null;

  allDirections: Direction[] = ['North', 'East', 'South', 'West'];
}
