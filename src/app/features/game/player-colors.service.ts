import { computed, inject, Injectable } from "@angular/core";
import { GameStateService } from "../../core/game/game-state.service";

const PLAYER_COLORS = ['#4477cc', '#c0503f', '#4fa36b', '#a56bc2', '#d9a441', '#3fb5b5'] as const;

@Injectable({ providedIn: 'root' })
export class PlayerColorsService
{
  private gameState = inject(GameStateService);

  private readonly colors = computed(() =>
  {
    return new Map(this.gameState.state().turnOrder.map((id, i) => [id, PLAYER_COLORS[i % PLAYER_COLORS.length]] as const));
  });

  of(userId: number): string
  {
    return this.colors().get(userId) ?? '#888888';
  }
}
