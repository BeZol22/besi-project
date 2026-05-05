import { Component, computed, input } from '@angular/core';
import { Icon } from '../icon/icon';
import { IconName } from '../icon/icon-registry';

@Component({
  selector: 'app-button',
  imports: [Icon],
  templateUrl: './button.html',
  styleUrl: './button.scss',
  host: {
    '[attr.variant]': 'variant()',
    '[attr.size]': 'size()',
    '[attr.disabled]': 'disabled() || null',
    '[attr.loading]': 'loading() || null',
    '[attr.fullwidth]': 'fullWidth() || null',
  },
})
export class Button {
  readonly type = input<'button' | 'submit' | 'reset'>('button');
  readonly variant = input<'primary' | 'secondary' | 'ghost' | 'danger'>(
    'primary',
  );
  readonly size = input<'sm' | 'md' | 'lg'>('md');
  readonly disabled = input<boolean>(false);
  readonly loading = input<boolean>(false);
  readonly fullWidth = input<boolean>(false);
  readonly iconLeft = input<IconName | undefined>(undefined);
  readonly iconRight = input<IconName | undefined>(undefined);

  protected readonly iconSize = computed(() => {
    switch (this.size()) {
      case 'sm':
        return 14;
      case 'lg':
        return 20;
      default:
        return 16;
    }
  });
}
