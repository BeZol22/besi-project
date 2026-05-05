import { Component, input, model } from '@angular/core';

export interface RadioOption {
  value: string;
  label: string;
}

@Component({
  selector: 'app-radio-group',
  templateUrl: './radio-group.html',
  styleUrl: './radio-group.scss',
  host: {
    '[attr.direction]': 'direction()',
    '[attr.disabled]': 'disabled() || null',
  },
})
export class RadioGroup {
  readonly options = input<RadioOption[]>([]);
  readonly value = model<string>('');
  readonly name = input<string>('radio-group');
  readonly direction = input<'row' | 'column'>('column');
  readonly disabled = input<boolean>(false);

  protected onSelect(opt: RadioOption) {
    if (this.disabled()) return;
    this.value.set(opt.value);
  }
}
