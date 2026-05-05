import { isPlatformBrowser } from '@angular/common';
import {
  Injectable,
  PLATFORM_ID,
  computed,
  inject,
  signal,
} from '@angular/core';

const STORAGE_KEY = 'besi-cookie-consent';
type Consent = 'accepted' | 'necessary-only';

@Injectable({ providedIn: 'root' })
export class CookieConsentService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly isBrowser = isPlatformBrowser(this.platformId);

  private readonly stored = signal<Consent | null>(this.load());
  readonly accepted = computed(() => this.stored() !== null);

  acceptAll() {
    this.save('accepted');
  }

  acceptNecessary() {
    this.save('necessary-only');
  }

  private save(value: Consent) {
    this.stored.set(value);
    if (!this.isBrowser) return;
    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch {
      // ignore
    }
  }

  private load(): Consent | null {
    if (!this.isBrowser) return null;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw === 'accepted' || raw === 'necessary-only' ? raw : null;
    } catch {
      return null;
    }
  }
}
