import { Component, input } from '@angular/core';

@Component({
  selector: 'app-card',
  templateUrl: './card.html',
  styleUrl: './card.scss',
  host: {
    '[attr.padding]': 'padding()',
    '[attr.interactive]': 'interactive() || null',
  },
})
export class Card {
  readonly padding = input<'none' | 'sm' | 'md' | 'lg'>('md');
  readonly interactive = input<boolean>(false);
}
