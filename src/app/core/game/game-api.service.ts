import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Direction } from './models/tile.model';
import { Observable } from 'rxjs';
import { buildUrl } from '../api/api-url.util';
import { GAME_ENDPOINTS } from './game.endpoints';
import { CommandAccepted, StateSnapshotDto, SubscribeResponse } from './api/game-api.dto';
import { ItemSlot } from './models/inventory.model';

export type LootChoice =
{
  keepNew: true;
  discard: ItemSlot;
} | {
  keepNew: false
};

@Injectable({
  providedIn: 'root',
})
export class GameApiService
{
  private http = inject(HttpClient);

  state(sessionId: number) : Observable<StateSnapshotDto>
  {
    return this.http.get<StateSnapshotDto>(buildUrl(GAME_ENDPOINTS.state(sessionId)));
  }

  subscribe(sessionId: number) : Observable<SubscribeResponse>
  {
    return this.http.get<SubscribeResponse>(buildUrl(GAME_ENDPOINTS.subscribe(sessionId)));
  }

  move(sessionId: number, direction: Direction, commandId: string): Observable<CommandAccepted>
  {
    return this.post(GAME_ENDPOINTS.move(sessionId), { direction, commandId } );
  }

  attack(sessionId: number, commandId: string) : Observable<CommandAccepted>
  {
    return this.post(GAME_ENDPOINTS.attack(sessionId), { commandId } );
  }

  resolveLoot(sessionId: number, choice: LootChoice, commandId: string) : Observable<CommandAccepted>
  {
    return this.post(GAME_ENDPOINTS.loot(sessionId), { ...choice, commandId });
  }

  pickup(sessionId: number, discard: ItemSlot | undefined, commandId: string) : Observable<CommandAccepted>
  {
    return this.post(GAME_ENDPOINTS.pickup(sessionId), { discard, commandId });
  }

  openChest(sessionId: number, commandId: string): Observable<CommandAccepted>
  {
    return this.post(GAME_ENDPOINTS.openChest(sessionId), { commandId });
  }

  private post(path: string, body: object) : Observable<CommandAccepted>
  {
    return this.http.post<CommandAccepted>(buildUrl(path), body);
  }
}
