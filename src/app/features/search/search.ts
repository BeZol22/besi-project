import { isPlatformBrowser } from '@angular/common';
import {
  Component,
  PLATFORM_ID,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRoute, Router } from '@angular/router';
import { LEVEL_LABELS, Level } from '../../core/models/level';
import {
  SearchFilters,
  SearchResult,
  SearchSort,
} from '../../core/models/search';
import { MockApiService } from '../../core/services/mock-api.service';
import { Icon } from '../../shared/components/icon/icon';
import { Pagination } from '../../shared/components/pagination/pagination';
import { Skeleton } from '../../shared/components/skeleton/skeleton';
import { FilterSidebar } from './components/filter-sidebar/filter-sidebar';
import { ResultEmpty } from './components/result-empty/result-empty';
import {
  FilterChip,
  SortBar,
} from './components/sort-bar/sort-bar';
import { TeacherCard } from './components/teacher-card/teacher-card';

const DEFAULT_PAGE_SIZE = 12;
const SKELETON_COUNT = 6;

@Component({
  selector: 'app-search',
  imports: [
    FilterSidebar,
    Icon,
    Pagination,
    ResultEmpty,
    Skeleton,
    SortBar,
    TeacherCard,
  ],
  templateUrl: './search.html',
  styleUrl: './search.scss',
})
export class Search {
  protected readonly api = inject(MockApiService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly isBrowser = isPlatformBrowser(this.platformId);

  protected readonly skeletons = Array.from({ length: SKELETON_COUNT });

  protected readonly queryParams = toSignal(this.route.queryParams, {
    initialValue: {} as Record<string, string | string[]>,
  });

  protected readonly filters = computed<SearchFilters>(() => {
    const p = this.queryParams() as Record<string, string | string[] | undefined>;
    return {
      query: this.firstString(p['q']),
      subjectIds: this.parseArray(p['subjects']),
      cityIds: this.parseArray(p['cities']),
      online: this.firstString(p['online']) === '1' ? true : undefined,
      levels: this.parseArray(p['levels']) as Level[],
      priceMax: p['priceMax']
        ? Number(this.firstString(p['priceMax']))
        : undefined,
      sort: (this.firstString(p['sort']) as SearchSort) || 'relevance',
      page: p['page'] ? Number(this.firstString(p['page'])) : 1,
      pageSize: DEFAULT_PAGE_SIZE,
    };
  });

  protected readonly result = signal<SearchResult | null>(null);
  protected readonly loading = signal(false);
  protected readonly mobileFiltersOpen = signal(false);

  protected readonly hasActiveFilters = computed(() => {
    const f = this.filters();
    return Boolean(
      f.online ||
        f.subjectIds?.length ||
        f.cityIds?.length ||
        f.levels?.length ||
        f.priceMax !== undefined ||
        f.query,
    );
  });

  protected readonly activeFilterCount = computed(() => {
    const f = this.filters();
    let count = 0;
    if (f.online) count++;
    count += f.subjectIds?.length ?? 0;
    count += f.cityIds?.length ?? 0;
    count += f.levels?.length ?? 0;
    if (f.priceMax !== undefined) count++;
    if (f.query) count++;
    return count;
  });

  protected readonly chips = computed<FilterChip[]>(() => {
    const f = this.filters();
    const chips: FilterChip[] = [];

    if (f.online) {
      chips.push({ id: 'online', label: 'Online' });
    }
    for (const id of f.subjectIds ?? []) {
      const subj = this.api.subjects.find((s) => s.id === id);
      if (subj) chips.push({ id: `subject:${id}`, label: subj.name });
    }
    for (const id of f.cityIds ?? []) {
      const city = this.api.cities.find((c) => c.id === id);
      if (city) chips.push({ id: `city:${id}`, label: city.name });
    }
    for (const lvl of f.levels ?? []) {
      chips.push({ id: `level:${lvl}`, label: LEVEL_LABELS[lvl] });
    }
    if (f.priceMax !== undefined) {
      chips.push({
        id: 'priceMax',
        label: `Max ${f.priceMax.toLocaleString('hu-HU')} Ft / óra`,
      });
    }
    return chips;
  });

  private searchSeq = 0;

  constructor() {
    inject(Title).setTitle('Tanárok keresése — Besi');
    inject(Meta).updateTag({ name: 'robots', content: 'noindex' });

    effect(() => {
      const f = this.filters();
      this.runSearch(f);
    });
  }

  private async runSearch(filters: SearchFilters) {
    if (!this.isBrowser) return;
    const seq = ++this.searchSeq;
    this.loading.set(true);
    const r = await this.api.searchTeachers(filters);
    if (seq !== this.searchSeq) return;
    this.result.set(r);
    this.loading.set(false);
  }

  protected onFilterChange(partial: Partial<SearchFilters>) {
    this.applyFilters({ ...partial, page: 1 });
  }

  protected onSortChange(sort: SearchSort) {
    this.applyFilters({ sort });
  }

  protected onPageChange(page: number) {
    this.applyFilters({ page });
    if (this.isBrowser) window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  protected onClearAll() {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {},
    });
  }

  protected onChipRemove(chipId: string) {
    const f = this.filters();
    const [type, value] = chipId.split(':');
    if (type === 'online') this.applyFilters({ online: undefined });
    else if (type === 'priceMax') this.applyFilters({ priceMax: undefined });
    else if (type === 'subject') {
      this.applyFilters({
        subjectIds: f.subjectIds?.filter((x) => x !== value) ?? [],
      });
    } else if (type === 'city') {
      this.applyFilters({
        cityIds: f.cityIds?.filter((x) => x !== value) ?? [],
      });
    } else if (type === 'level') {
      this.applyFilters({
        levels: (f.levels?.filter((x) => x !== value) as Level[]) ?? [],
      });
    }
  }

  private applyFilters(partial: Partial<SearchFilters>) {
    const merged = { ...this.filters(), ...partial };
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: this.serializeFilters(merged),
    });
  }

  private firstString(v: string | string[] | undefined): string | undefined {
    if (Array.isArray(v)) return v[0];
    return v || undefined;
  }

  private parseArray(v: string | string[] | undefined): string[] {
    if (!v) return [];
    if (Array.isArray(v)) return v;
    return v.split(',').filter(Boolean);
  }

  private serializeFilters(f: SearchFilters): Record<string, string> {
    const out: Record<string, string> = {};
    if (f.query) out['q'] = f.query;
    if (f.subjectIds?.length) out['subjects'] = f.subjectIds.join(',');
    if (f.cityIds?.length) out['cities'] = f.cityIds.join(',');
    if (f.online) out['online'] = '1';
    if (f.levels?.length) out['levels'] = f.levels.join(',');
    if (f.priceMax !== undefined) out['priceMax'] = String(f.priceMax);
    if (f.sort && f.sort !== 'relevance') out['sort'] = f.sort;
    if (f.page && f.page > 1) out['page'] = String(f.page);
    return out;
  }
}
