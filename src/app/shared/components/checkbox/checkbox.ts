import { Component, input, model } from '@angular/core';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-checkbox',
  imports: [Icon],
  templateUrl: './checkbox.html',
  styleUrl: './checkbox.scss',
  host: {
    '[attr.disabled]': 'disabled() || null',
  },
})
export class Checkbox {
  readonly checked = model<boolean>(false);
  readonly label = input<string | undefined>(undefined);
  readonly disabled = input<boolean>(false);

  protected onChange(e: Event) {
    this.checked.set((e.target as HTMLInputElement).checked);
  }
}
