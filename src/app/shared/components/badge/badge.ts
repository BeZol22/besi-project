import { Component, input } from '@angular/core';

@Component({
  selector: 'app-badge',
  templateUrl: './badge.html',
  styleUrl: './badge.scss',
  host: {
    '[attr.variant]': 'variant()',
    '[attr.size]': 'size()',
  },
})
export class Badge {
  readonly variant = input<
    'neutral' | 'success' | 'warning' | 'danger' | 'accent'
  >('neutral');
  readonly size = input<'sm' | 'md'>('md');
}
