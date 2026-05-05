import {
  Component,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { Router, RouterLink } from '@angular/router';
import { Teacher } from '../../core/models/teacher';
import { MockApiService } from '../../core/services/mock-api.service';
import { PlatformStateService } from '../../core/services/platform-state.service';
import { Badge } from '../../shared/components/badge/badge';
import { Icon } from '../../shared/components/icon/icon';
import { IconName } from '../../shared/components/icon/icon-registry';
import { Select } from '../../shared/components/select/select';
import { Skeleton } from '../../shared/components/skeleton/skeleton';
import { TextInput } from '../../shared/components/text-input/text-input';
import { TeacherCard } from '../search/components/teacher-card/teacher-card';

const POPULAR_SUBJECT_IDS = [
  'matek',
  'angol',
  'nemet',
  'programozas',
  'erettsegi-emelt',
  'nyelvvizsga',
  'fizika',
  'magyar-irodalom',
];

const SUBJECT_ICONS: Record<string, IconName> = {
  matek: 'edit',
  angol: 'globe',
  nemet: 'globe',
  programozas: 'sliders',
  'erettsegi-emelt': 'check-circle',
  nyelvvizsga: 'check-circle',
  fizika: 'edit',
  'magyar-irodalom': 'edit',
};

@Component({
  selector: 'app-home',
  imports: [RouterLink, Badge, Icon, Select, Skeleton, TeacherCard, TextInput],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  protected readonly api = inject(MockApiService);
  protected readonly platformState = inject(PlatformStateService);
  private readonly router = inject(Router);

  protected readonly featured = signal<Teacher[] | null>(null);

  protected readonly queryText = signal('');
  protected readonly locationValue = signal('');

  protected readonly locationOptions = computed(() => [
    { value: '', label: 'Bárhol' },
    ...this.api.cities.map((c) => ({ value: c.id, label: c.name })),
  ]);

  protected readonly popularSubjects = computed(() =>
    POPULAR_SUBJECT_IDS.map((id) => {
      const s = this.api.subjects.find((x) => x.id === id);
      return {
        id,
        name: s?.name ?? id,
        icon: SUBJECT_ICONS[id] ?? 'edit',
      };
    }),
  );

  protected readonly stats = computed(() => ({
    teacherCount: this.platformState.teacherCount(),
    subjectCount: this.api.subjects.length,
    cityCount: this.api.cities.length,
  }));

  protected readonly steps = [
    {
      icon: 'search' as IconName,
      title: 'Keress tanárt',
      desc: 'Szűrj tantárgy, helyszín, ár és online opció szerint.',
    },
    {
      icon: 'mail' as IconName,
      title: 'Írj neki',
      desc: 'Egyezzetek meg időpontban, díjban — ingyen, az oldalon belül.',
    },
    {
      icon: 'check-circle' as IconName,
      title: 'Tanulj',
      desc: 'Online vagy személyesen, ahogy nektek jó. Kötelezettség nélkül.',
    },
  ];

  constructor() {
    inject(Title).setTitle('Besi — Találd meg a tanárodat');
    inject(Meta).updateTag({
      name: 'description',
      content:
        'Korrepetálás, nyelvtanulás, érettségi és nyelvvizsga felkészítés. Találd meg a hozzád illő tanárt — szűrj tantárgyra, helyszínre, árra.',
    });

    effect(() => {
      this.loadFeatured();
    });
  }

  private async loadFeatured() {
    const list = await this.api.getFeaturedTeachers(4);
    this.featured.set(list);
  }

  protected onSearch() {
    const params: Record<string, string> = {};
    const q = this.queryText().trim();
    const loc = this.locationValue();
    if (q) params['q'] = q;
    if (loc) params['cities'] = loc;
    this.router.navigate(['/kereses'], { queryParams: params });
  }
}
