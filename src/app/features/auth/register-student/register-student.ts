import { Component, inject, signal } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { Button } from '../../../shared/components/button/button';
import { Checkbox } from '../../../shared/components/checkbox/checkbox';
import { TextInput } from '../../../shared/components/text-input/text-input';
import { ToastService } from '../../../shared/services/toast.service';

@Component({
  selector: 'app-register-student',
  imports: [Button, Checkbox, RouterLink, TextInput],
  templateUrl: './register-student.html',
  styleUrl: './register-student.scss',
})
export class RegisterStudent {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly toast = inject(ToastService);

  protected readonly firstName = signal('');
  protected readonly lastName = signal('');
  protected readonly email = signal('');
  protected readonly password = signal('');
  protected readonly accepted = signal(false);
  protected readonly loading = signal(false);
  protected readonly error = signal<string | undefined>(undefined);

  constructor() {
    inject(Title).setTitle('Diák regisztráció — Besi');
  }

  protected async onSubmit() {
    const fn = this.firstName().trim();
    const ln = this.lastName().trim();
    const em = this.email().trim();
    const pw = this.password();

    if (!fn || !ln || !em || !pw) {
      this.error.set('Minden mező kitöltése kötelező.');
      return;
    }
    if (pw.length < 6) {
      this.error.set('A jelszó legalább 6 karakter legyen.');
      return;
    }
    if (!this.accepted()) {
      this.error.set('El kell fogadnod az ÁSZF-et.');
      return;
    }

    this.error.set(undefined);
    this.loading.set(true);
    try {
      const user = await this.auth.register({
        email: em,
        firstName: fn,
        lastName: ln,
        role: 'student',
      });
      this.toast.success(`Üdv a Besin, ${user.firstName}!`);
      const returnTo =
        this.route.snapshot.queryParamMap.get('returnTo') ?? '/';
      this.router.navigateByUrl(returnTo);
    } catch {
      this.error.set('Regisztráció sikertelen. Próbáld újra.');
    } finally {
      this.loading.set(false);
    }
  }
}
