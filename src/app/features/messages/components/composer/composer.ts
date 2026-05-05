import { Component, input, output, signal } from '@angular/core';
import { Button } from '../../../../shared/components/button/button';
import { Textarea } from '../../../../shared/components/textarea/textarea';

const PHONE_RE = /(?:\+?36|06)?[\s-]?(?:\d[\s-]?){8,}\d/;
const EMAIL_RE = /[A-Za-z0-9._%+\-]+@[A-Za-z0-9.\-]+\.[A-Za-z]{2,}/;
const URL_RE = /\b(?:https?:\/\/|www\.)\S+\b/i;

@Component({
  selector: 'app-composer',
  imports: [Button, Textarea],
  templateUrl: './composer.html',
  styleUrl: './composer.scss',
})
export class Composer {
  readonly disabled = input<boolean>(false);
  readonly sending = input<boolean>(false);
  readonly send = output<string>();

  protected readonly body = signal('');
  protected readonly error = signal<string | undefined>(undefined);

  protected onSubmit() {
    const body = this.body().trim();
    if (!body) return;
    if (PHONE_RE.test(body) || EMAIL_RE.test(body) || URL_RE.test(body)) {
      this.error.set(
        'Telefonszám, e-mail és link megosztása nem engedélyezett.',
      );
      return;
    }
    this.error.set(undefined);
    this.send.emit(body);
    this.body.set('');
  }
}
