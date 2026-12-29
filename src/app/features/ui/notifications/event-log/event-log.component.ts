import { Component, inject } from '@angular/core';
import { EventLogService } from '../../../../core/game/event-log.service';
import { TranslocoPipe } from '@jsverse/transloco';
import { ItemLabelComponent } from '../../item-label/item-label.component';

@Component({
  selector: 'app-event-log',
  imports: [TranslocoPipe, ItemLabelComponent],
  templateUrl: './event-log.component.html',
  styleUrl: './event-log.component.scss',
})
export class EventLogComponent
{
  private readonly log = inject(EventLogService);

  protected readonly entries = this.log.entries;
}
