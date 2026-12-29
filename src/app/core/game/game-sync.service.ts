import { inject, Injectable, signal } from "@angular/core";
import { GameApiService } from "./game-api.service";
import { GameStateService } from "./game-state.service";
import { EventSourcePolyfill, MessageEvent } from "event-source-polyfill";
import { GameEvent, VersionedGameEvent } from "./models/events.model";
import { firstValueFrom } from "rxjs";
import { SubscribeResponse } from "./api/game-api.dto";
import { toGameState } from "./api/snapshot.mapper";
import { GameEventPlaybackService } from "./game-event-playback.service";
import { CombatPresentationService } from "./combat-presentation.service";
import { EventLogService } from "./event-log.service";

export type SyncStatus = 'idle' | 'syncing' | 'live' | 'error';

@Injectable({ providedIn: 'root' })
export class GameSyncService
{
  private api = inject(GameApiService);
  private gameState = inject(GameStateService);
  private playback = inject(GameEventPlaybackService);
  private presentation = inject(CombatPresentationService);
  private log = inject(EventLogService);

  private lastVersion = 0;

  readonly status = signal<SyncStatus>('idle');
  readonly connection = signal<'connecting' | 'open' | 'retrying'>('connecting');

  private es: EventSourcePolyfill | null = null;
  private sessionId: number | null = null;
  private buffer: VersionedGameEvent[] = [];
  private resyncing = false;
  private hasOpenedBefore = false;
  private reconnectTimer: ReturnType<typeof setTimeout> | null = null;

  private reconnectAttempt = 0;

  constructor()
  {
    this.playback.onFailure = () => void this.resync();
  }

  async connect(sessionId: number): Promise<void>
  {
    this.disconnect();

    this.sessionId = sessionId;

    this.status.set('syncing');

    try {
      const sub = await firstValueFrom(this.api.subscribe(sessionId));
      this.open(sessionId, sub);
      await this.resync();
    } catch {
      this.status.set('error');
    }
  }

  disconnect(): void
  {
    if (this.reconnectTimer)
    {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }

    this.es?.close();

    this.es = null;
    this.sessionId = null;
    this.buffer = [];
    this.hasOpenedBefore = false;
    this.resyncing = false;
    this.reconnectAttempt = 0;

    this.playback.clear();
    this.log.clear();

    this.status.set('idle');
  }

  private open(sessionId: number, sub: SubscribeResponse) : void
  {
    const url = new URL(sub.hubUrl);
    sub.topics.forEach(t => url.searchParams.append('topic', t));

    const es = new EventSourcePolyfill(url.toString(), {
      headers: { Authorization: `Bearer ${sub.token}` }
    });

    this.es = es;

    es.onmessage = (e: MessageEvent) => {
      this.onMessage(JSON.parse(e.data) as GameEvent);
    }

    es.onopen = () =>
    {
      if (this.es !== es)
        return;

      this.reconnectAttempt = 0;

      console.debug('[sync] SSE otvorené');
      this.connection.set('open');

      if (this.hasOpenedBefore)
        void this.resync();

      this.hasOpenedBefore = true;
    }

    es.onerror = () =>
    {
      if (this.es !== es)
        return;

      es.close();
      this.scheduleReconnect(sessionId);
    }

    this.es = es;
  }

  private onMessage(event: GameEvent) : void
  {
    if (event.eventType === 'CommandRejected')
    {
      const matched = this.gameState.applyCommandRejected(event);

      if (matched && event.command === 'attack')
        this.presentation.reset();

      return;
    }

    if (this.status() !== 'live')
    {
      this.buffer.push(event);
      return;
    }

    const expected = this.lastVersion + 1;

    if (event.version < expected)
      return;

    if (event.version > expected)
    {
      this.buffer.push(event);
      void this.resync();
      return;
    }

    this.accept(event);
  }

  private accept(event: VersionedGameEvent): void
  {
    this.lastVersion = event.version;
    this.playback.enqueue(event);
  }

  private scheduleReconnect(sessionId: number): void
  {
    if (this.reconnectTimer !== null || this.sessionId !== sessionId)
      return;

    this.connection.set('retrying');
    const delay = Math.min(1000 * 2 ** this.reconnectAttempt, 10_000);
    this.reconnectAttempt++;

    this.reconnectTimer = setTimeout(async () =>
    {
      this.reconnectTimer = null;

      if (this.sessionId !== sessionId)
        return;

      try {
        const sub = await firstValueFrom(this.api.subscribe(sessionId));

        if (this.sessionId !== sessionId)
          return;

        this.hasOpenedBefore = true;

        this.open(sessionId, sub);
      } catch {
        this.scheduleReconnect(sessionId);
      }
    }, delay);
  }

  private async resync(): Promise<void>
  {
    if (this.resyncing || this.sessionId === null)
      return;

    this.resyncing = true;
    this.status.set('syncing');

    try {
      for (let attempt = 0; attempt < 3; attempt++)
      {
        const dto = await firstValueFrom(this.api.state(this.sessionId));
        this.playback.clear();
        this.gameState.loadSnapshot(toGameState(dto));
        this.lastVersion = dto.version;
        if (this.drainBuffer())
        {
          this.status.set('live');
          return;
        }
      }
      this.status.set('error');
    } catch {
      this.status.set('error');
    } finally {
      this.resyncing = false;
    }
  }

  private drainBuffer(): boolean
  {
    const events = this.buffer.sort((a, b) => a.version - b.version);
    this.buffer = [];

    for (const e of events)
    {
      const expected = this.lastVersion + 1;

      if (e.version < expected)
        continue;

      if (e.version > expected)
        return false;

      this.accept(e);
    }

    return true;
  }
}
