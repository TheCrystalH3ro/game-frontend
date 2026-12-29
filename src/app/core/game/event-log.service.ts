import { Injectable, signal } from "@angular/core";
import { Item } from "./models/item.model";

export type LogEntry = { id: number; key: string; params: Record<string, unknown>; item?: Item }

const MAX_LOGS_ENTRIES = 6;

@Injectable({ providedIn: 'root' })
export class EventLogService
{
  private entriesSig = signal<LogEntry[]>([]);
  readonly entries = this.entriesSig.asReadonly();

  private nextId = 1;

  add(key: string, params: Record<string, unknown>, item?: Item): void
  {
    this.entriesSig.update(list => [...list, { id: this.nextId++, key, params, item }].slice(-MAX_LOGS_ENTRIES));
  }

  clear() : void
  {
    this.entriesSig.set([]);
  }
}
