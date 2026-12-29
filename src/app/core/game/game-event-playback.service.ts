import { inject, Injectable } from "@angular/core";
import { GameStateService } from "./game-state.service";
import { CombatPresentationService } from "./combat-presentation.service";
import { VersionedGameEvent } from "./models/events.model";
import { sleep } from "../helpers/async.util";
import { AnnouncementService } from "../ui/announcement.service";
import { EventLogService } from "./event-log.service";

const RESULT_HOLD_MS = 1200;

@Injectable({ providedIn: 'root' })
export class GameEventPlaybackService
{
  private gameState = inject(GameStateService);
  private presentation = inject(CombatPresentationService);
  private announcements = inject(AnnouncementService);
  private log = inject(EventLogService);

  private queue: VersionedGameEvent[] = [];
  private running = false;
  private generation = 0;

  onFailure: (() => void) | null = null;

  enqueue(event: VersionedGameEvent): void
  {
    this.queue.push(event);
    void this.run();
  }

  clear(): void
  {
    this.generation++;
    this.queue = [];
    this.running = false;
    this.presentation.reset();
    this.announcements.clear();
  }

  private async run(): Promise<void>
  {
    if (this.running)
      return;

    this.running = true;
    const gen = this.generation;

    try {
      while (this.queue.length > 0)
      {
        const event = this.queue.shift();

        try {
          if (event !== undefined)
            await this.play(event, gen);
        } catch(err)
        {
          console.error('[playback] event zlyhal, spúšťam resync', event, err);
          this.queue = [];
          this.onFailure?.();
          return;
        }

        if (gen !== this.generation)
          return;
      }
    } finally {
      if (gen === this.generation)
        this.running = false;
    }
  }

  private async play(event: VersionedGameEvent, gen: number): Promise<void>
  {
    switch (event.eventType)
    {
      case 'DiceRoll':
        await this.presentation.settle(event.rolls);
        this.logEvent(event);
        if (gen === this.generation)
          this.gameState.applyEvent(event);

        return;
      case 'CombatResult':
        this.gameState.applyEvent(event);
        this.presentation.showResult(event.result);
        this.logEvent(event);
        await sleep(RESULT_HOLD_MS);

        if (gen === this.generation)
          this.presentation.reset();

        return;
      case 'TurnChanged':
        this.gameState.applyEvent(event);
        this.logEvent(event);
        const state = this.gameState.state();
        const mine = event.activeUserId === state.localUserId;
        const name = state.players.get(event.activeUserId)?.username ?? '?';
        this.announcements.announce(mine ? 'game.announce.yourTurn' : 'game.announce.playerTurn', { name }, mine);
        return;

      default:
        this.gameState.applyEvent(event);
        this.logEvent(event);
    }
  }

  private logEvent(event: VersionedGameEvent): void
  {
    const state = this.gameState.state();
    const name = (id: number) => state.players.get(id)?.username ?? '?';

    switch (event.eventType)
    {
      case 'PlayerMoved':
        if (event.tilePlaced !== null)
          this.log.add('game.log.newRoom', { who: name(event.userId) });
        return;
      case 'CombatResult':
        const who = name(event.userId);
        this.log.add(`game.log.${event.result}`, { who });

        if (event.loot?.outcome === 'added')
          this.log.add('game.log.loot', { who: name(event.userId) }, event.loot.item);

        return;
      case 'TurnChanged':
        this.log.add('game.log.turn', { number: event.turnNumber, who: name(event.activeUserId) });
        return;
      case 'DiceRoll':
        return;
      case 'InventoryChanged':
      case 'TokenChanged':
        return;
      default: {
        const _exhaustive: never = event;
        return _exhaustive;
      }
    }
  }
}
