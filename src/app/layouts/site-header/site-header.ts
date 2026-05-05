import { Component, computed, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { Avatar } from '../../shared/components/avatar/avatar';
import { Icon } from '../../shared/components/icon/icon';
import { ToastService } from '../../shared/services/toast.service';

@Component({
  selector: 'app-site-header',
  imports: [RouterLink, RouterLinkActive, Avatar, Icon],
  templateUrl: './site-header.html',
  styleUrl: './site-header.scss',
  host: {
    '[attr.mobile-open]': 'mobileOpen() ? "" : null',
  },
})
export class SiteHeader {
  protected readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly toast = inject(ToastService);

  protected readonly mobileOpen = signal(false);

  protected readonly userName = computed(() => {
    const u = this.auth.currentUser();
    return u ? `${u.lastName} ${u.firstName}` : '';
  });

  constructor() {
    this.router.events.subscribe(() => this.closeMobile());
  }

  protected toggleMobile() {
    this.mobileOpen.update((v) => !v);
  }

  protected closeMobile() {
    this.mobileOpen.set(false);
  }

  protected logout() {
    const name = this.auth.currentUser()?.firstName;
    this.auth.logout();
    this.toast.info(name ? `Viszlát, ${name}!` : 'Kijelentkeztél.');
    this.router.navigateByUrl('/');
  }
}
