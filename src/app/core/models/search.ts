import { Level } from './level';
import { Teacher } from './teacher';

export type SearchSort = 'relevance' | 'price-asc' | 'price-desc' | 'newest';

export interface SearchFilters {
  query?: string;
  subjectIds?: string[];
  cityIds?: string[];
  online?: boolean;
  levels?: Level[];
  priceMin?: number;
  priceMax?: number;
  sort?: SearchSort;
  page?: number;
  pageSize?: number;
}

export interface SearchResult {
  teachers: Teacher[];
  total: number;
  page: number;
  pageSize: number;
}
