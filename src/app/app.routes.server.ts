import { RenderMode, ServerRoute } from '@angular/ssr';
import { TEACHERS } from './core/mock/teachers.mock';

export const serverRoutes: ServerRoute[] = [
  {
    path: 'tanar/:slug',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () =>
      TEACHERS.map((t) => ({ slug: t.slug })),
  },
  {
    path: 'profil',
    renderMode: RenderMode.Client,
  },
  {
    path: 'uzenetek',
    renderMode: RenderMode.Client,
  },
  {
    path: 'uzenetek/:threadId',
    renderMode: RenderMode.Client,
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender,
  },
];
