import { Component, input, model } from '@angular/core';

@Component({
  selector: 'app-text-input',
  templateUrl: './text-input.html',
  styleUrl: './text-input.scss',
  host: {
    '[attr.size]': 'size()',
    '[attr.invalid]': 'error() ? "" : null',
    '[attr.disabled]': 'disabled() || null',
  },
})
export class TextInput {
  readonly value = model<string>('');
  readonly type = input<'text' | 'email' | 'password' | 'tel' | 'number'>(
    'text',
  );
  readonly placeholder = input<string>('');
  readonly label = input<string | undefined>(undefined);
  readonly hint = input<string | undefined>(undefined);
  readonly error = input<string | undefined>(undefined);
  readonly disabled = input<boolean>(false);
  readonly size = input<'sm' | 'md'>('md');
  readonly autocomplete = input<string | undefined>(undefined);

  protected onInput(e: Event) {
    this.value.set((e.target as HTMLInputElement).value);
  }
}
