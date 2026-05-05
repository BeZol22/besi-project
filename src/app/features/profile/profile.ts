import { isPlatformBrowser } from '@angular/common';
import {
  Component,
  PLATFORM_ID,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import { Title } from '@angular/platform-browser';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { MockApiService } from '../../core/services/mock-api.service';
import { Avatar } from '../../shared/components/avatar/avatar';
import { Badge } from '../../shared/components/badge/badge';
import { Button } from '../../shared/components/button/button';
import { Checkbox } from '../../shared/components/checkbox/checkbox';
import { Icon } from '../../shared/components/icon/icon';
import { TextInput } from '../../shared/components/text-input/text-input';
import { ToastService } from '../../shared/services/toast.service';

const PREFS_KEY = 'besi-prefs';

interface Prefs {
  emailNotifications: boolean;
}

const DEFAULT_PREFS: Prefs = { emailNotifications: true };

@Component({
  selector: 'app-profile',
  imports: [Avatar, Badge, Button, Checkbox, Icon, RouterLink, TextInput],
  templateUrl: './profile.html',
  styleUrl: './profile.scss',
})
export class Profile {
  protected readonly auth = inject(AuthService);
  private readonly api = inject(MockApiService);
  private readonly router = inject(Router);
  private readonly toast = inject(ToastService);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly isBrowser = isPlatformBrowser(this.platformId);

  protected readonly editing = signal(false);
  protected readonly firstName = signal('');
  protected readonly lastName = signal('');
  protected readonly savingName = signal(false);
  protected readonly threadCount = signal(0);
  protected readonly emailNotifications = signal(
    DEFAULT_PREFS.emailNotifications,
  );

  protected readonly fullName = computed(() => {
    const u = this.auth.currentUser();
    return u ? `${u.lastName} ${u.firstName}` : '';
  });

  protected readonly roleLabel = computed(() => {
    const role = this.auth.currentUser()?.role;
    if (role === 'teacher') return 'Tanár';
    if (role === 'student') return 'Diák';
    return '';
  });

  constructor() {
    inject(Title).setTitle('Profilod — Besi');
    this.loadPrefs();

    effect(() => {
      const u = this.auth.currentUser();
      if (u) {
        if (!this.editing()) {
          this.firstName.set(u.firstName);
          this.lastName.set(u.lastName);
        }
        this.loadThreadCount(u.id);
      }
    });

    effect(() => {
      const enabled = this.emailNotifications();
      if (this.isBrowser) {
        try {
          localStorage.setItem(
            PREFS_KEY,
            JSON.stringify({ emailNotifications: enabled }),
          );
        } catch {
          // ignore
        }
      }
    });
  }

  private loadPrefs() {
    if (!this.isBrowser) return;
    try {
      const raw = localStorage.getItem(PREFS_KEY);
      if (raw) {
        const p = JSON.parse(raw) as Prefs;
        this.emailNotifications.set(p.emailNotifications ?? true);
      }
    } catch {
      // ignore
    }
  }

  private async loadThreadCount(uid: string) {
    const threads = await this.api.getThreadsForUser(uid);
    this.threadCount.set(threads.length);
  }

  protected startEdit() {
    this.editing.set(true);
  }

  protected cancelEdit() {
    const u = this.auth.currentUser();
    if (u) {
      this.firstName.set(u.firstName);
      this.lastName.set(u.lastName);
    }
    this.editing.set(false);
  }

  protected async saveName() {
    const fn = this.firstName().trim();
    const ln = this.lastName().trim();
    if (!fn || !ln) {
      this.toast.error('A név megadása kötelező.');
      return;
    }
    this.savingName.set(true);
    if (this.isBrowser) await new Promise((r) => setTimeout(r, 300));
    this.auth.updateUser({ firstName: fn, lastName: ln });
    this.editing.set(false);
    this.savingName.set(false);
    this.toast.success('Profil frissítve.');
  }

  protected logout() {
    const name = this.auth.currentUser()?.firstName;
    this.auth.logout();
    this.toast.info(name ? `Viszlát, ${name}!` : 'Kijelentkeztél.');
    this.router.navigateByUrl('/');
  }
}
