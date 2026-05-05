import { Component, input, model } from '@angular/core';

@Component({
  selector: 'app-range-slider',
  templateUrl: './range-slider.html',
  styleUrl: './range-slider.scss',
  host: {
    '[attr.disabled]': 'disabled() || null',
  },
})
export class RangeSlider {
  readonly min = input<number>(0);
  readonly max = input<number>(100);
  readonly step = input<number>(1);
  readonly value = model<number>(0);
  readonly unit = input<string>('');
  readonly disabled = input<boolean>(false);

  protected onInput(e: Event) {
    this.value.set(Number((e.target as HTMLInputElement).value));
  }

  protected formatValue(v: number): string {
    return v.toLocaleString('hu-HU') + (this.unit() ? ` ${this.unit()}` : '');
  }
}
