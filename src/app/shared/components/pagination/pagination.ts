import { Component, computed, input, model } from '@angular/core';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-pagination',
  imports: [Icon],
  templateUrl: './pagination.html',
  styleUrl: './pagination.scss',
})
export class Pagination {
  readonly current = model<number>(1);
  readonly total = input.required<number>();
  readonly pageSize = input<number>(10);

  protected readonly totalPages = computed(() =>
    Math.max(1, Math.ceil(this.total() / this.pageSize())),
  );

  protected readonly visiblePages = computed<(number | 'gap')[]>(() => {
    const tp = this.totalPages();
    const cur = this.current();
    if (tp <= 7) return Array.from({ length: tp }, (_, i) => i + 1);

    const pages: (number | 'gap')[] = [1];
    if (cur > 3) pages.push('gap');
    for (let i = Math.max(2, cur - 1); i <= Math.min(tp - 1, cur + 1); i++) {
      pages.push(i);
    }
    if (cur < tp - 2) pages.push('gap');
    pages.push(tp);
    return pages;
  });

  protected go(p: number) {
    if (p < 1 || p > this.totalPages() || p === this.current()) return;
    this.current.set(p);
  }

  protected prev() {
    this.go(this.current() - 1);
  }

  protected next() {
    this.go(this.current() + 1);
  }

  protected isGap(p: number | 'gap'): p is 'gap' {
    return p === 'gap';
  }
}
