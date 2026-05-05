import { isPlatformBrowser } from '@angular/common';
import {
  Component,
  PLATFORM_ID,
  computed,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { Router, RouterLink } from '@angular/router';
import { LEVEL_LABELS, Level } from '../../core/models/level';
import { Teacher } from '../../core/models/teacher';
import { AuthService } from '../../core/services/auth.service';
import { MockApiService } from '../../core/services/mock-api.service';
import { PlatformStateService } from '../../core/services/platform-state.service';
import { Avatar } from '../../shared/components/avatar/avatar';
import { Badge } from '../../shared/components/badge/badge';
import { Button } from '../../shared/components/button/button';
import { Icon } from '../../shared/components/icon/icon';
import { Modal } from '../../shared/components/modal/modal';
import { Skeleton } from '../../shared/components/skeleton/skeleton';
import { Tag } from '../../shared/components/tag/tag';
import { Textarea } from '../../shared/components/textarea/textarea';
import { ToastService } from '../../shared/services/toast.service';

const PHONE_RE = /(?:\+?36|06)?[\s-]?(?:\d[\s-]?){8,}\d/;
const EMAIL_RE = /[A-Za-z0-9._%+\-]+@[A-Za-z0-9.\-]+\.[A-Za-z]{2,}/;
const URL_RE = /\b(?:https?:\/\/|www\.)\S+\b/i;

@Component({
  selector: 'app-teacher-profile',
  imports: [
    RouterLink,
    Avatar,
    Badge,
    Button,
    Icon,
    Modal,
    Skeleton,
    Tag,
    Textarea,
  ],
  templateUrl: './teacher-profile.html',
  styleUrl: './teacher-profile.scss',
})
export class TeacherProfile {
  protected readonly api = inject(MockApiService);
  protected readonly auth = inject(AuthService);
  private readonly platformState = inject(PlatformStateService);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly toast = inject(ToastService);
  private readonly router = inject(Router);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly isBrowser = isPlatformBrowser(this.platformId);

  readonly slug = input.required<string>();

  protected readonly teacher = signal<Teacher | null>(null);
  protected readonly loading = signal(true);
  protected readonly notFound = signal(false);

  protected readonly messageModalOpen = signal(false);
  protected readonly messageBody = signal('');
  protected readonly messageError = signal<string | undefined>(undefined);
  protected readonly sending = signal(false);

  protected readonly fullName = computed(() => {
    const t = this.teacher();
    return t ? `${t.lastName} ${t.firstName}` : '';
  });

  protected readonly subjectNames = computed(() =>
    (this.teacher()?.subjects ?? []).map(
      (s) =>
        this.api.subjects.find((x) => x.id === s.subjectId)?.name ??
        s.subjectId,
    ),
  );

  protected readonly mainCity = computed(() => {
    const t = this.teacher();
    if (!t) return '';
    const cityId = t.cities[0];
    return this.api.cities.find((c) => c.id === cityId)?.name ?? '';
  });

  protected readonly priceRange = computed(() => {
    const t = this.teacher();
    if (!t) return '';
    const min = t.hourlyRateMin.toLocaleString('hu-HU');
    const max = t.hourlyRateMax.toLocaleString('hu-HU');
    return `${min} – ${max} Ft / óra`;
  });

  protected readonly tier = computed(() => {
    const t = this.teacher();
    return t ? this.platformState.effectiveTier(t) : null;
  });

  protected readonly responseTimeLabel = computed(() => {
    const h = this.teacher()?.responseTimeHours;
    if (!h) return '';
    if (h <= 1) return 'Általában 1 órán belül válaszol';
    if (h < 24) return `Általában ${h} órán belül válaszol`;
    return `Általában ${Math.round(h / 24)} napon belül válaszol`;
  });

  protected readonly memberSinceLabel = computed(() => {
    const iso = this.teacher()?.memberSince;
    if (!iso) return '';
    return new Date(iso).toLocaleDateString('hu-HU', {
      year: 'numeric',
      month: 'long',
    });
  });

  protected readonly lastActiveLabel = computed(() => {
    const iso = this.teacher()?.lastActive;
    if (!iso) return '';
    const days = Math.floor(
      (Date.now() - new Date(iso).getTime()) / 86400000,
    );
    if (days <= 0) return 'ma';
    if (days === 1) return 'tegnap';
    if (days < 7) return `${days} napja`;
    return `${Math.floor(days / 7)} hete`;
  });

  protected readonly modalTitle = computed(() =>
    this.auth.isAuthenticated()
      ? `Üzenet ${this.teacher()?.firstName ?? ''} részére`
      : 'Bejelentkezés szükséges',
  );

  protected readonly returnUrl = computed(() =>
    this.teacher() ? `/tanar/${this.teacher()!.slug}` : '/',
  );

  constructor() {
    effect(() => {
      const slug = this.slug();
      this.load(slug);
    });
  }

  private async load(slug: string) {
    this.loading.set(true);
    this.notFound.set(false);
    const t = await this.api.getTeacherBySlug(slug);
    this.teacher.set(t);
    this.notFound.set(t === null);
    this.loading.set(false);
    if (t) this.applyMeta(t);
  }

  private applyMeta(t: Teacher) {
    const name = `${t.lastName} ${t.firstName}`;
    const subjectName =
      this.api.subjects.find((s) => s.id === t.subjects[0]?.subjectId)?.name ??
      'tanár';
    const city = this.api.cities.find((c) => c.id === t.cities[0])?.name ?? '';
    const cityPart = city && city !== 'Online' ? `${city} · ` : '';
    const desc = t.bio.length > 160 ? t.bio.slice(0, 157) + '…' : t.bio;

    this.title.setTitle(
      `${name} — ${subjectName} tanár · ${cityPart}Besi`,
    );
    this.meta.updateTag({ name: 'description', content: desc });
    this.meta.updateTag({
      property: 'og:title',
      content: `${name} — ${subjectName} tanár`,
    });
    this.meta.updateTag({ property: 'og:description', content: desc });
    this.meta.updateTag({ property: 'og:image', content: t.photoUrl });
    this.meta.updateTag({ property: 'og:type', content: 'profile' });
  }

  protected subjectName(id: string): string {
    return this.api.subjects.find((s) => s.id === id)?.name ?? id;
  }

  protected levelLabels(levels: Level[]): string {
    return levels.map((l) => LEVEL_LABELS[l]).join(' · ');
  }

  protected onContactClick() {
    this.messageError.set(undefined);
    this.messageBody.set('');
    this.messageModalOpen.set(true);
  }

  protected async onSendMessage() {
    const body = this.messageBody().trim();
    if (!body) {
      this.messageError.set('Az üzenet nem lehet üres.');
      return;
    }
    if (PHONE_RE.test(body) || EMAIL_RE.test(body) || URL_RE.test(body)) {
      this.messageError.set(
        'Telefonszám, e-mail és link megosztása nem engedélyezett.',
      );
      return;
    }
    this.messageError.set(undefined);
    const t = this.teacher();
    const u = this.auth.currentUser();
    if (!t || !u) return;
    this.sending.set(true);
    try {
      const thread = await this.api.findOrCreateThread(t.id, u.id);
      await this.api.sendMessage(thread.id, u.id, body);
      this.messageBody.set('');
      this.messageModalOpen.set(false);
      this.toast.success(`Üzenet elküldve ${t.firstName} részére.`);
      this.router.navigate(['/uzenetek', thread.id]);
    } finally {
      this.sending.set(false);
    }
  }
}
