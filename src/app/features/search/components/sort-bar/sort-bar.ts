import { Component, input, output } from '@angular/core';
import { SearchSort } from '../../../../core/models/search';
import { Select, SelectOption } from '../../../../shared/components/select/select';
import { Tag } from '../../../../shared/components/tag/tag';

export interface FilterChip {
  id: string;
  label: string;
}

@Component({
  selector: 'app-sort-bar',
  imports: [Select, Tag],
  templateUrl: './sort-bar.html',
  styleUrl: './sort-bar.scss',
})
export class SortBar {
  readonly total = input.required<number>();
  readonly sort = input.required<SearchSort>();
  readonly chips = input<FilterChip[]>([]);

  readonly sortChange = output<SearchSort>();
  readonly chipRemove = output<string>();
  readonly clearAll = output<void>();

  protected readonly sortOptions: SelectOption[] = [
    { value: 'relevance', label: 'Relevancia' },
    { value: 'price-asc', label: 'Ár (növekvő)' },
    { value: 'price-desc', label: 'Ár (csökkenő)' },
    { value: 'newest', label: 'Legújabb' },
  ];

  protected onSortChange(value: string) {
    this.sortChange.emit(value as SearchSort);
  }
}
