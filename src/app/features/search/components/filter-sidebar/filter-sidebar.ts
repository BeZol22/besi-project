import { Component, computed, input, output } from '@angular/core';
import { Category } from '../../../../core/models/category';
import { City } from '../../../../core/models/city';
import { LEVEL_LABELS, Level } from '../../../../core/models/level';
import { SearchFilters } from '../../../../core/models/search';
import { Subject } from '../../../../core/models/subject';
import { Checkbox } from '../../../../shared/components/checkbox/checkbox';
import { RangeSlider } from '../../../../shared/components/range-slider/range-slider';
import {
  Select,
  SelectOption,
} from '../../../../shared/components/select/select';

const PRICE_MAX_DEFAULT = 15000;
const PRICE_MIN = 3000;
const PRICE_STEP = 500;

@Component({
  selector: 'app-filter-sidebar',
  imports: [Checkbox, RangeSlider, Select],
  templateUrl: './filter-sidebar.html',
  styleUrl: './filter-sidebar.scss',
})
export class FilterSidebar {
  readonly filters = input.required<SearchFilters>();
  readonly subjects = input.required<Subject[]>();
  readonly categories = input.required<Category[]>();
  readonly cities = input.required<City[]>();

  readonly change = output<Partial<SearchFilters>>();
  readonly clearAll = output<void>();

  protected readonly priceMin = PRICE_MIN;
  protected readonly priceMaxDefault = PRICE_MAX_DEFAULT;
  protected readonly priceStep = PRICE_STEP;

  protected readonly levels: { value: Level; label: string }[] = [
    { value: 'altalanos', label: LEVEL_LABELS.altalanos },
    { value: 'kozepiskola', label: LEVEL_LABELS.kozepiskola },
    { value: 'egyetem', label: LEVEL_LABELS.egyetem },
    { value: 'felnott', label: LEVEL_LABELS.felnott },
  ];

  protected readonly cityOptions = computed<SelectOption[]>(() => [
    { value: '', label: 'Összes város' },
    ...this.cities().map((c) => ({ value: c.id, label: c.name })),
  ]);

  protected readonly cityValue = computed(
    () => this.filters().cityIds?.[0] ?? '',
  );

  protected readonly priceValue = computed(
    () => this.filters().priceMax ?? PRICE_MAX_DEFAULT,
  );

  protected readonly hasFilters = computed(() => {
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

  protected subjectsInCategory(categoryId: string): Subject[] {
    return this.subjects().filter((s) => s.categoryId === categoryId);
  }

  protected isSubjectSelected(id: string): boolean {
    return this.filters().subjectIds?.includes(id) ?? false;
  }

  protected toggleSubject(id: string, checked: boolean) {
    const current = this.filters().subjectIds ?? [];
    const next = checked
      ? [...current, id]
      : current.filter((x) => x !== id);
    this.change.emit({ subjectIds: next });
  }

  protected isLevelSelected(level: Level): boolean {
    return this.filters().levels?.includes(level) ?? false;
  }

  protected toggleLevel(level: Level, checked: boolean) {
    const current = this.filters().levels ?? [];
    const next = checked
      ? [...current, level]
      : current.filter((x) => x !== level);
    this.change.emit({ levels: next });
  }

  protected onOnlineToggle(checked: boolean) {
    this.change.emit({ online: checked || undefined });
  }

  protected onCityChange(value: string) {
    this.change.emit({ cityIds: value ? [value] : [] });
  }

  protected onPriceChange(value: number) {
    this.change.emit({
      priceMax: value < PRICE_MAX_DEFAULT ? value : undefined,
    });
  }
}
