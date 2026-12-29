import { Injectable, signal } from '@angular/core';

export type Announcement =
{
  id: number;
  mine: boolean;
  key: string;
  params: Record<string, unknown>
};

const ANNOUNCEMENT_MS = 2300;

@Injectable({
  providedIn: 'root',
})
export class AnnouncementService
{
  private announcementSig = signal<Announcement[]>([]);
  readonly announcements = this.announcementSig.asReadonly();

  private nextId = 1;
  private timer: ReturnType<typeof setTimeout> | null = null;

  announce(key: string, params: Record<string, unknown>, mine: boolean): void
  {
    this.clear();
    this.announcementSig.set([{ id: this.nextId++, mine, key, params }]);
    this.timer = setTimeout(() => this.clear(), ANNOUNCEMENT_MS);
  }

  clear() : void
  {
    if (this.timer !== null)
    {
      clearTimeout(this.timer);
      this.timer = null;
    }

    this.announcementSig.set([]);
  }
}
