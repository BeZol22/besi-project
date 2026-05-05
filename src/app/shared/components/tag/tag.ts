import { Component, input, output } from '@angular/core';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-tag',
  imports: [Icon],
  templateUrl: './tag.html',
  styleUrl: './tag.scss',
  host: {
    '[attr.variant]': 'variant()',
    '[attr.removable]': 'removable() || null',
  },
})
export class Tag {
  readonly variant = input<'static' | 'filter'>('static');
  readonly removable = input<boolean>(false);
  readonly remove = output<void>();
}
