import { Category } from '../models/category';

export const CATEGORIES: Category[] = [
  { id: 'nyelvek', name: 'Nyelvek', slug: 'nyelvek', icon: 'globe' },
  { id: 'iskolai', name: 'Iskolai tantárgyak', slug: 'iskolai', icon: 'edit' },
  { id: 'it', name: 'Informatika & IT', slug: 'it', icon: 'sliders' },
  {
    id: 'vizsga',
    name: 'Vizsgafelkészítés',
    slug: 'vizsgafelkeszites',
    icon: 'check-circle',
  },
  { id: 'muveszet', name: 'Művészet', slug: 'muveszet', icon: 'star' },
];
