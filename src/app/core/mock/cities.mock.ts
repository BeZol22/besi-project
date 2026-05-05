import { City } from '../models/city';

export const CITIES: City[] = [
  { id: 'online', name: 'Online', slug: 'online', isOnline: true },

  // Budapest + districts
  { id: 'budapest', name: 'Budapest', slug: 'budapest' },
  {
    id: 'bp-2',
    name: 'Budapest II.',
    slug: 'budapest-ii',
    parentId: 'budapest',
  },
  {
    id: 'bp-3',
    name: 'Budapest III.',
    slug: 'budapest-iii',
    parentId: 'budapest',
  },
  {
    id: 'bp-5',
    name: 'Budapest V.',
    slug: 'budapest-v',
    parentId: 'budapest',
  },
  {
    id: 'bp-6',
    name: 'Budapest VI.',
    slug: 'budapest-vi',
    parentId: 'budapest',
  },
  {
    id: 'bp-7',
    name: 'Budapest VII.',
    slug: 'budapest-vii',
    parentId: 'budapest',
  },
  {
    id: 'bp-8',
    name: 'Budapest VIII.',
    slug: 'budapest-viii',
    parentId: 'budapest',
  },
  {
    id: 'bp-9',
    name: 'Budapest IX.',
    slug: 'budapest-ix',
    parentId: 'budapest',
  },
  {
    id: 'bp-11',
    name: 'Budapest XI.',
    slug: 'budapest-xi',
    parentId: 'budapest',
  },
  {
    id: 'bp-13',
    name: 'Budapest XIII.',
    slug: 'budapest-xiii',
    parentId: 'budapest',
  },
  {
    id: 'bp-14',
    name: 'Budapest XIV.',
    slug: 'budapest-xiv',
    parentId: 'budapest',
  },

  // Major cities
  { id: 'debrecen', name: 'Debrecen', slug: 'debrecen' },
  { id: 'szeged', name: 'Szeged', slug: 'szeged' },
  { id: 'pecs', name: 'Pécs', slug: 'pecs' },
  { id: 'gyor', name: 'Győr', slug: 'gyor' },
  { id: 'miskolc', name: 'Miskolc', slug: 'miskolc' },
  { id: 'nyiregyhaza', name: 'Nyíregyháza', slug: 'nyiregyhaza' },
  { id: 'kecskemet', name: 'Kecskemét', slug: 'kecskemet' },
  {
    id: 'szekesfehervar',
    name: 'Székesfehérvár',
    slug: 'szekesfehervar',
  },
  { id: 'veszprem', name: 'Veszprém', slug: 'veszprem' },
  { id: 'eger', name: 'Eger', slug: 'eger' },
];
