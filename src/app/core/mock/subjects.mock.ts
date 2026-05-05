import { Subject } from '../models/subject';

export const SUBJECTS: Subject[] = [
  // Languages
  { id: 'angol', name: 'Angol', slug: 'angol', categoryId: 'nyelvek' },
  { id: 'nemet', name: 'Német', slug: 'nemet', categoryId: 'nyelvek' },
  { id: 'francia', name: 'Francia', slug: 'francia', categoryId: 'nyelvek' },
  { id: 'olasz', name: 'Olasz', slug: 'olasz', categoryId: 'nyelvek' },
  { id: 'spanyol', name: 'Spanyol', slug: 'spanyol', categoryId: 'nyelvek' },
  { id: 'orosz', name: 'Orosz', slug: 'orosz', categoryId: 'nyelvek' },
  { id: 'latin', name: 'Latin', slug: 'latin', categoryId: 'nyelvek' },

  // School subjects
  { id: 'matek', name: 'Matematika', slug: 'matek', categoryId: 'iskolai' },
  { id: 'fizika', name: 'Fizika', slug: 'fizika', categoryId: 'iskolai' },
  { id: 'kemia', name: 'Kémia', slug: 'kemia', categoryId: 'iskolai' },
  { id: 'biologia', name: 'Biológia', slug: 'biologia', categoryId: 'iskolai' },
  {
    id: 'foldrajz',
    name: 'Földrajz',
    slug: 'foldrajz',
    categoryId: 'iskolai',
  },
  {
    id: 'tortenelem',
    name: 'Történelem',
    slug: 'tortenelem',
    categoryId: 'iskolai',
  },
  {
    id: 'magyar-irodalom',
    name: 'Magyar irodalom',
    slug: 'magyar-irodalom',
    categoryId: 'iskolai',
  },
  {
    id: 'magyar-nyelv',
    name: 'Magyar nyelv',
    slug: 'magyar-nyelv',
    categoryId: 'iskolai',
  },
  { id: 'etika', name: 'Etika', slug: 'etika', categoryId: 'iskolai' },
  {
    id: 'kozgazdasagtan',
    name: 'Közgazdaságtan',
    slug: 'kozgazdasagtan',
    categoryId: 'iskolai',
  },
  {
    id: 'pszichologia',
    name: 'Pszichológia',
    slug: 'pszichologia',
    categoryId: 'iskolai',
  },

  // IT
  {
    id: 'informatika',
    name: 'Informatika',
    slug: 'informatika',
    categoryId: 'it',
  },
  {
    id: 'programozas',
    name: 'Programozás',
    slug: 'programozas',
    categoryId: 'it',
  },
  { id: 'excel', name: 'Excel', slug: 'excel', categoryId: 'it' },
  {
    id: 'web-fejlesztes',
    name: 'Webfejlesztés',
    slug: 'web-fejlesztes',
    categoryId: 'it',
  },

  // Exam prep
  {
    id: 'erettsegi-kozep',
    name: 'Érettségi (közép)',
    slug: 'erettsegi-kozep',
    categoryId: 'vizsga',
  },
  {
    id: 'erettsegi-emelt',
    name: 'Érettségi (emelt)',
    slug: 'erettsegi-emelt',
    categoryId: 'vizsga',
  },
  {
    id: 'felveteli',
    name: 'Felvételi',
    slug: 'felveteli',
    categoryId: 'vizsga',
  },
  {
    id: 'nyelvvizsga',
    name: 'Nyelvvizsga (B2 / C1)',
    slug: 'nyelvvizsga',
    categoryId: 'vizsga',
  },

  // Arts
  { id: 'rajz', name: 'Rajz', slug: 'rajz', categoryId: 'muveszet' },
  { id: 'zene', name: 'Zene', slug: 'zene', categoryId: 'muveszet' },
  { id: 'enek', name: 'Ének', slug: 'enek', categoryId: 'muveszet' },
];
