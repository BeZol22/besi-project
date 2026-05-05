import { Component, input, model } from '@angular/core';

@Component({
  selector: 'app-textarea',
  templateUrl: './textarea.html',
  styleUrl: './textarea.scss',
  host: {
    '[attr.invalid]': 'error() ? "" : null',
    '[attr.disabled]': 'disabled() || null',
  },
})
export class Textarea {
  readonly value = model<string>('');
  readonly placeholder = input<string>('');
  readonly label = input<string | undefined>(undefined);
  readonly hint = input<string | undefined>(undefined);
  readonly error = input<string | undefined>(undefined);
  readonly disabled = input<boolean>(false);
  readonly rows = input<number>(4);
  readonly maxLength = input<number | undefined>(undefined);

  protected onInput(e: Event) {
    this.value.set((e.target as HTMLTextAreaElement).value);
  }
}
