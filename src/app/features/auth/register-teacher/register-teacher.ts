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
import { Category } from '../../../core/models/category';
import { LEVEL_LABELS, Level } from '../../../core/models/level';
import { Subject } from '../../../core/models/subject';
import { AuthService } from '../../../core/services/auth.service';
import { MockApiService } from '../../../core/services/mock-api.service';
import { Button } from '../../../shared/components/button/button';
import { Checkbox } from '../../../shared/components/checkbox/checkbox';
import { Icon } from '../../../shared/components/icon/icon';
import { RangeSlider } from '../../../shared/components/range-slider/range-slider';
import {
  Select,
  SelectOption,
} from '../../../shared/components/select/select';
import { Textarea } from '../../../shared/components/textarea/textarea';
import { TextInput } from '../../../shared/components/text-input/text-input';
import { ToastService } from '../../../shared/services/toast.service';

interface TeacherDraft {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  subjects: string[];
  levels: Level[];
  cities: string[];
  online: boolean;
  hourlyRate: number;
  bio: string;
  photoUrl: string;
}

const DRAFT_KEY = 'besi-teacher-draft';
const STEPS = [
  'Alapok',
  'Tantárgyak',
  'Helyszín',
  'Bemutatkozás',
  'Áttekintés',
] as const;

const DEFAULT_DRAFT: TeacherDraft = {
  firstName: '',
  lastName: '',
  email: '',
  password: '',
  subjects: [],
  levels: [],
  cities: [],
  online: false,
  hourlyRate: 6000,
  bio: '',
  photoUrl: '',
};

@Component({
  selector: 'app-register-teacher',
  imports: [
    Button,
    Checkbox,
    Icon,
    RangeSlider,
    RouterLink,
    Select,
    Textarea,
    TextInput,
  ],
  templateUrl: './register-teacher.html',
  styleUrl: './register-teacher.scss',
})
export class RegisterTeacher {
  protected readonly api = inject(MockApiService);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly toast = inject(ToastService);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly isBrowser = isPlatformBrowser(this.platformId);

  protected readonly steps = STEPS;
  protected readonly currentStep = signal(0);
  protected readonly draft = signal<TeacherDraft>({ ...DEFAULT_DRAFT });
  protected readonly stepError = signal<string | undefined>(undefined);
  protected readonly accepted = signal(false);
  protected readonly submitting = signal(false);

  protected readonly levelOptions: { value: Level; label: string }[] = [
    { value: 'altalanos', label: LEVEL_LABELS.altalanos },
    { value: 'kozepiskola', label: LEVEL_LABELS.kozepiskola },
    { value: 'egyetem', label: LEVEL_LABELS.egyetem },
    { value: 'felnott', label: LEVEL_LABELS.felnott },
  ];

  protected readonly cityOptions = computed<SelectOption[]>(() => [
    { value: '', label: 'Válassz várost' },
    ...this.api.cities
      .filter((c) => !c.isOnline)
      .map((c) => ({ value: c.id, label: c.name })),
  ]);

  protected readonly progress = computed(
    () => Math.round(((this.currentStep() + 1) / STEPS.length) * 100),
  );

  protected readonly subjectsByCategory = computed(() => {
    const map = new Map<Category, Subject[]>();
    for (const cat of this.api.categories) {
      map.set(
        cat,
        this.api.subjects.filter((s) => s.categoryId === cat.id),
      );
    }
    return Array.from(map.entries());
  });

  protected readonly summarySubjects = computed(() =>
    this.draft()
      .subjects.map(
        (id) => this.api.subjects.find((s) => s.id === id)?.name ?? id,
      )
      .join(', '),
  );

  protected readonly summaryCities = computed(() => {
    const d = this.draft();
    const cities = d.cities
      .map((id) => this.api.cities.find((c) => c.id === id)?.name)
      .filter(Boolean);
    if (d.online) cities.push('Online');
    return cities.join(', ') || '—';
  });

  protected readonly summaryLevels = computed(() =>
    this.draft()
      .levels.map((l) => LEVEL_LABELS[l])
      .join(' · '),
  );

  constructor() {
    inject(Title).setTitle('Tanár regisztráció — Besi');
    this.loadDraft();
    effect(() => {
      const d = this.draft();
      if (this.isBrowser) {
        try {
          localStorage.setItem(DRAFT_KEY, JSON.stringify(d));
        } catch {
          // ignore storage errors
        }
      }
    });
  }

  private loadDraft() {
    if (!this.isBrowser) return;
    try {
      const raw = localStorage.getItem(DRAFT_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as TeacherDraft;
        this.draft.set({ ...DEFAULT_DRAFT, ...parsed });
      }
    } catch {
      // ignore
    }
  }

  protected update<K extends keyof TeacherDraft>(
    key: K,
    value: TeacherDraft[K],
  ) {
    this.draft.update((d) => ({ ...d, [key]: value }));
  }

  protected toggleSubject(id: string, checked: boolean) {
    this.draft.update((d) => ({
      ...d,
      subjects: checked
        ? [...d.subjects, id]
        : d.subjects.filter((x) => x !== id),
    }));
  }

  protected toggleLevel(level: Level, checked: boolean) {
    this.draft.update((d) => ({
      ...d,
      levels: checked
        ? [...d.levels, level]
        : d.levels.filter((x) => x !== level),
    }));
  }

  protected isSubjectChecked(id: string): boolean {
    return this.draft().subjects.includes(id);
  }

  protected isLevelChecked(level: Level): boolean {
    return this.draft().levels.includes(level);
  }

  protected onCityChange(value: string) {
    this.update('cities', value ? [value] : []);
  }

  protected next() {
    const err = this.validate(this.currentStep());
    if (err) {
      this.stepError.set(err);
      return;
    }
    this.stepError.set(undefined);
    this.currentStep.update((s) => Math.min(s + 1, STEPS.length - 1));
  }

  protected back() {
    this.stepError.set(undefined);
    this.currentStep.update((s) => Math.max(s - 1, 0));
  }

  private validate(step: number): string | undefined {
    const d = this.draft();
    if (step === 0) {
      if (!d.lastName.trim() || !d.firstName.trim()) return 'A név megadása kötelező.';
      if (!/.+@.+\..+/.test(d.email)) return 'Érvénytelen e-mail cím.';
      if (d.password.length < 6) return 'A jelszó legalább 6 karakter legyen.';
    }
    if (step === 1) {
      if (d.subjects.length === 0)
        return 'Válassz legalább egy tantárgyat.';
      if (d.levels.length === 0)
        return 'Válassz legalább egy korosztályt.';
    }
    if (step === 2) {
      if (d.cities.length === 0 && !d.online)
        return 'Adj meg egy várost vagy jelöld be az "Online" lehetőséget.';
    }
    if (step === 3) {
      if (d.bio.trim().length < 30)
        return 'A bemutatkozás legalább 30 karakter legyen.';
    }
    return undefined;
  }

  protected async onSubmit() {
    if (!this.accepted()) {
      this.stepError.set('El kell fogadnod az ÁSZF-et.');
      return;
    }
    this.stepError.set(undefined);
    this.submitting.set(true);
    try {
      const d = this.draft();
      await this.auth.register({
        email: d.email,
        firstName: d.firstName,
        lastName: d.lastName,
        role: 'teacher',
      });
      if (this.isBrowser) {
        try {
          localStorage.removeItem(DRAFT_KEY);
        } catch {
          // ignore
        }
      }
      this.toast.success(
        `Szia ${d.firstName}! A profilod ellenőrzés alatt — hamarosan élesítjük.`,
      );
      this.router.navigateByUrl('/');
    } catch {
      this.stepError.set('Regisztráció sikertelen. Próbáld újra.');
    } finally {
      this.submitting.set(false);
    }
  }

  protected formatPrice(v: number): string {
    return v.toLocaleString('hu-HU') + ' Ft / óra';
  }
}
