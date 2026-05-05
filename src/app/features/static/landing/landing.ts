import {
  Component,
  computed,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { Teacher } from '../../../core/models/teacher';
import { MockApiService } from '../../../core/services/mock-api.service';
import { Icon } from '../../../shared/components/icon/icon';
import { Skeleton } from '../../../shared/components/skeleton/skeleton';
import { TeacherCard } from '../../search/components/teacher-card/teacher-card';

@Component({
  selector: 'app-landing',
  imports: [Icon, RouterLink, Skeleton, TeacherCard],
  templateUrl: './landing.html',
  styleUrl: './landing.scss',
})
export class Landing {
  protected readonly api = inject(MockApiService);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);

  readonly subjectId = input<string>('');
  readonly headline = input<string>('');
  readonly intro = input<string>('');

  protected readonly teachers = signal<Teacher[]>([]);
  protected readonly loading = signal(true);
  protected readonly skeletons = Array.from({ length: 4 });

  protected readonly subject = computed(() =>
    this.api.subjects.find((s) => s.id === this.subjectId()),
  );

  protected readonly visibleTeachers = computed(() =>
    this.teachers().slice(0, 6),
  );

  protected readonly totalCount = computed(() => this.teachers().length);

  constructor() {
    effect(() => {
      const id = this.subjectId();
      if (id) this.load(id);
    });
  }

  private async load(subjectId: string) {
    this.loading.set(true);
    const result = await this.api.searchTeachers({
      subjectIds: [subjectId],
      pageSize: 50,
    });
    this.teachers.set(result.teachers);
    this.loading.set(false);
    this.applyMeta(result.total);
  }

  private applyMeta(count: number) {
    const subjName = this.subject()?.name ?? this.headline();
    const t = `${this.headline()} — ${count} tanár · Besi`;
    const d = `${subjName} korrepetálás és felkészítés. ${count} ellenőrzött tanár, online és személyes órákkal Magyarországon.`;
    this.title.setTitle(t);
    this.meta.updateTag({ name: 'description', content: d });
    this.meta.updateTag({ property: 'og:title', content: t });
    this.meta.updateTag({ property: 'og:description', content: d });
  }
}
