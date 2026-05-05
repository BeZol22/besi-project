import { Component, inject, signal } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { Button } from '../../../shared/components/button/button';
import { TextInput } from '../../../shared/components/text-input/text-input';
import { ToastService } from '../../../shared/services/toast.service';

@Component({
  selector: 'app-login',
  imports: [Button, RouterLink, TextInput],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly toast = inject(ToastService);

  protected readonly email = signal('');
  protected readonly password = signal('');
  protected readonly loading = signal(false);
  protected readonly error = signal<string | undefined>(undefined);

  constructor() {
    inject(Title).setTitle('Bejelentkezés — Besi');
  }

  protected async onSubmit() {
    if (!this.email().trim() || !this.password()) {
      this.error.set('Töltsd ki mindkét mezőt.');
      return;
    }
    this.error.set(undefined);
    this.loading.set(true);
    try {
      const user = await this.auth.login(this.email().trim(), this.password());
      this.toast.success(`Szia, ${user.firstName}!`);
      const returnTo =
        this.route.snapshot.queryParamMap.get('returnTo') ?? '/';
      this.router.navigateByUrl(returnTo);
    } catch {
      this.error.set('Bejelentkezés sikertelen. Próbáld újra.');
    } finally {
      this.loading.set(false);
    }
  }

  protected loginAsDemo() {
    this.email.set('demo@besi.hu');
    this.password.set('demo');
    this.onSubmit();
  }
}
