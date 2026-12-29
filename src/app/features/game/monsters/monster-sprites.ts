import { Type } from "@angular/core";
import { MonsterKind } from "./monster-kind";
import { DragonMonsterComponent } from "./sprites/dragon-monster.component";
import { GenericMonsterComponent } from "./sprites/generic-monster.component";
import { RatMonsterComponent } from "./sprites/rat-monster.component";
import { SkeletonMonsterComponent } from "./sprites/skeleton-monster.component";
import { SpiderMonsterComponent } from "./sprites/spider-monster.component";

export const MONSTER_SPRITES: Record<MonsterKind, Type<unknown>> =
{
  generic: GenericMonsterComponent,
  skeleton: SkeletonMonsterComponent,
  rat: RatMonsterComponent,
  spider: SpiderMonsterComponent,
  dragon: DragonMonsterComponent
};
