import { Component, inject, signal } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { Button } from '../../../shared/components/button/button';
import { TextInput } from '../../../shared/components/text-input/text-input';
import { Textarea } from '../../../shared/components/textarea/textarea';
import { ToastService } from '../../../shared/services/toast.service';

@Component({
  selector: 'app-contact',
  imports: [Button, TextInput, Textarea],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  private readonly toast = inject(ToastService);

  protected readonly name = signal('');
  protected readonly email = signal('');
  protected readonly message = signal('');
  protected readonly sending = signal(false);
  protected readonly error = signal<string | undefined>(undefined);

  constructor() {
    inject(Title).setTitle('Kapcsolat — Besi');
    inject(Meta).updateTag({
      name: 'description',
      content: 'Lépj kapcsolatba a Besi csapatával — kérdés, visszajelzés, panasz.',
    });
  }

  protected async onSubmit() {
    if (
      !this.name().trim() ||
      !this.email().trim() ||
      !this.message().trim()
    ) {
      this.error.set('Minden mező kitöltése kötelező.');
      return;
    }
    if (!/.+@.+\..+/.test(this.email())) {
      this.error.set('Érvénytelen e-mail cím.');
      return;
    }
    this.error.set(undefined);
    this.sending.set(true);
    await new Promise((r) => setTimeout(r, 500));
    this.sending.set(false);
    this.name.set('');
    this.email.set('');
    this.message.set('');
    this.toast.success('Üzenet elküldve. 1-2 napon belül válaszolunk.');
  }
}
