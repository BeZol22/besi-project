import {
  Component,
  ElementRef,
  HostListener,
  computed,
  inject,
  input,
  model,
  signal,
} from '@angular/core';
import { Icon } from '../icon/icon';

export interface SelectOption {
  value: string;
  label: string;
}

@Component({
  selector: 'app-select',
  imports: [Icon],
  templateUrl: './select.html',
  styleUrl: './select.scss',
  host: {
    '[attr.size]': 'size()',
    '[attr.invalid]': 'invalid() ? "" : null',
    '[attr.disabled]': 'disabled() || null',
    '[attr.open]': 'open() ? "" : null',
  },
})
export class Select {
  private readonly el =
    inject<ElementRef<HTMLElement>>(ElementRef<HTMLElement>);

  readonly options = input<SelectOption[]>([]);
  readonly value = model<string>('');
  readonly placeholder = input<string>('Válassz...');
  readonly disabled = input<boolean>(false);
  readonly invalid = input<boolean>(false);
  readonly size = input<'sm' | 'md'>('md');

  protected readonly open = signal(false);
  protected readonly highlightedIndex = signal<number>(-1);

  protected readonly selectedLabel = computed(
    () => this.options().find((o) => o.value === this.value())?.label,
  );

  protected toggle() {
    if (this.disabled()) return;
    this.open.update((v) => !v);
    if (this.open()) {
      const idx = this.options().findIndex((o) => o.value === this.value());
      this.highlightedIndex.set(idx >= 0 ? idx : 0);
    }
  }

  protected selectOption(opt: SelectOption) {
    this.value.set(opt.value);
    this.open.set(false);
  }

  @HostListener('document:click', ['$event'])
  protected onDocClick(e: MouseEvent) {
    if (!this.el.nativeElement.contains(e.target as Node)) {
      this.open.set(false);
    }
  }

  @HostListener('keydown', ['$event'])
  protected onKeydown(e: KeyboardEvent) {
    if (this.disabled()) return;

    if (!this.open()) {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') {
        e.preventDefault();
        this.toggle();
      }
      return;
    }

    if (e.key === 'Escape') {
      e.preventDefault();
      this.open.set(false);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      this.highlightedIndex.update((i) =>
        Math.min(i + 1, this.options().length - 1),
      );
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      this.highlightedIndex.update((i) => Math.max(i - 1, 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const opt = this.options()[this.highlightedIndex()];
      if (opt) this.selectOption(opt);
    }
  }
}
