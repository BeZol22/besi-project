import { Component, HostListener, input, model } from '@angular/core';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-modal',
  imports: [Icon],
  templateUrl: './modal.html',
  styleUrl: './modal.scss',
  host: {
    '[attr.size]': 'size()',
    '[attr.open]': 'open() ? "" : null',
  },
})
export class Modal {
  readonly open = model<boolean>(false);
  readonly title = input<string | undefined>(undefined);
  readonly size = input<'sm' | 'md' | 'lg'>('md');
  readonly closeOnBackdrop = input<boolean>(true);

  protected close() {
    this.open.set(false);
  }

  protected onBackdropClick() {
    if (this.closeOnBackdrop()) this.close();
  }

  @HostListener('document:keydown.escape')
  protected onEscape() {
    if (this.open()) this.close();
  }
}
