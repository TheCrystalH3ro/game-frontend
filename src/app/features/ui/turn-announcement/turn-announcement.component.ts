import { Component, inject } from '@angular/core';
import { AnnouncementService } from '../../../core/ui/announcement.service';
import { TranslocoPipe } from '@jsverse/transloco';

@Component({
  selector: 'app-turn-announcement',
  imports: [TranslocoPipe],
  templateUrl: './turn-announcement.component.html',
  styleUrl: './turn-announcement.component.scss',
})
export class TurnAnnouncementComponent
{
  private readonly announcements = inject(AnnouncementService);

  readonly items = this.announcements.announcements;
}
