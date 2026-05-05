import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: 'dev/components',
    loadComponent: () =>
      import('./features/dev-components/dev-components').then(
        (m) => m.DevComponents,
      ),
  },
  {
    path: 'bejelentkezes',
    loadComponent: () =>
      import('./layouts/auth-layout/auth-layout').then((m) => m.AuthLayout),
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./features/auth/login/login').then((m) => m.Login),
      },
    ],
  },
  {
    path: 'regisztracio',
    loadComponent: () =>
      import('./layouts/auth-layout/auth-layout').then((m) => m.AuthLayout),
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./features/auth/register-choice/register-choice').then(
            (m) => m.RegisterChoice,
          ),
      },
      {
        path: 'diak',
        loadComponent: () =>
          import('./features/auth/register-student/register-student').then(
            (m) => m.RegisterStudent,
          ),
      },
      {
        path: 'tanar',
        loadComponent: () =>
          import('./features/auth/register-teacher/register-teacher').then(
            (m) => m.RegisterTeacher,
          ),
      },
    ],
  },
  {
    path: '',
    loadComponent: () =>
      import('./layouts/main-layout/main-layout').then((m) => m.MainLayout),
    children: [
      {
        path: '',
        pathMatch: 'full',
        loadComponent: () =>
          import('./features/home/home').then((m) => m.Home),
      },
      {
        path: 'kereses',
        loadComponent: () =>
          import('./features/search/search').then((m) => m.Search),
      },
      {
        path: 'tanar/:slug',
        loadComponent: () =>
          import('./features/teacher-profile/teacher-profile').then(
            (m) => m.TeacherProfile,
          ),
      },
      {
        path: 'rolunk',
        loadComponent: () =>
          import('./features/static/about/about').then((m) => m.About),
      },
      {
        path: 'gyik',
        loadComponent: () =>
          import('./features/static/faq/faq').then((m) => m.Faq),
      },
      {
        path: 'aszf',
        loadComponent: () =>
          import('./features/static/terms/terms').then((m) => m.Terms),
      },
      {
        path: 'adatvedelem',
        loadComponent: () =>
          import('./features/static/privacy/privacy').then((m) => m.Privacy),
      },
      {
        path: 'kapcsolat',
        loadComponent: () =>
          import('./features/static/contact/contact').then((m) => m.Contact),
      },
      {
        path: 'hogyan-mukodik',
        loadComponent: () =>
          import('./features/static/how-it-works/how-it-works').then(
            (m) => m.HowItWorks,
          ),
      },
      {
        path: 'matek-tanar',
        loadComponent: () =>
          import('./features/static/landing/landing').then((m) => m.Landing),
        data: {
          subjectId: 'matek',
          headline: 'Matek tanár',
          intro:
            'Korrepetálás általánostól egyetemig — érettségi felkészítés is. Online vagy személyesen.',
        },
      },
      {
        path: 'angol-tanar',
        loadComponent: () =>
          import('./features/static/landing/landing').then((m) => m.Landing),
        data: {
          subjectId: 'angol',
          headline: 'Angol tanár',
          intro:
            'Beszélgetős, vizsgafelkészítős vagy üzleti angol — nálunk megtalálod a hozzád illő stílust.',
        },
      },
      {
        path: 'nemet-tanar',
        loadComponent: () =>
          import('./features/static/landing/landing').then((m) => m.Landing),
        data: {
          subjectId: 'nemet',
          headline: 'Német tanár',
          intro:
            'Kezdőtől C1-ig, Goethe-vizsga felkészítés — anyanyelvű és magyar tanárokkal.',
        },
      },
      {
        path: 'programozas-tanar',
        loadComponent: () =>
          import('./features/static/landing/landing').then((m) => m.Landing),
        data: {
          subjectId: 'programozas',
          headline: 'Programozás tanár',
          intro:
            'Python, Java, JavaScript — kezdőtől interjúfelkészítésig, iparági fejlesztőktől.',
        },
      },
      {
        path: 'erettsegi-felkeszito',
        loadComponent: () =>
          import('./features/static/landing/landing').then((m) => m.Landing),
        data: {
          subjectId: 'erettsegi-emelt',
          headline: 'Érettségi felkészítő',
          intro:
            'Emelt szintű érettségire specializálódott tanárok — strukturált, ütemezett felkészítéssel.',
        },
      },
      {
        path: 'nyelvvizsga-felkeszito',
        loadComponent: () =>
          import('./features/static/landing/landing').then((m) => m.Landing),
        data: {
          subjectId: 'nyelvvizsga',
          headline: 'Nyelvvizsga felkészítő',
          intro:
            'B2 és C1 nyelvvizsga felkészítés — ECL, Origó, TELC, Cambridge, Goethe.',
        },
      },
      {
        path: 'profil',
        canActivate: [authGuard],
        loadComponent: () =>
          import('./features/profile/profile').then((m) => m.Profile),
      },
      {
        path: 'uzenetek',
        canActivate: [authGuard],
        loadComponent: () =>
          import('./features/messages/messages').then((m) => m.Messages),
        children: [
          {
            path: ':threadId',
            loadComponent: () =>
              import('./features/messages/thread/thread').then(
                (m) => m.Thread,
              ),
          },
        ],
      },
      {
        path: '**',
        loadComponent: () =>
          import('./features/static/not-found/not-found').then(
            (m) => m.NotFound,
          ),
      },
    ],
  },
];
