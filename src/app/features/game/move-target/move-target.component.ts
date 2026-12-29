import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-move-target',
  imports: [],
  templateUrl: './move-target.component.html',
  styleUrl: './move-target.component.scss',
})
export class MoveTargetComponent
{
  readonly isUnexplored = input<boolean>(false);

  readonly onClick = output<void>();
}
