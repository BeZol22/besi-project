import { Message, Thread } from '../models/message';

export const THREADS: Thread[] = [
  {
    id: 'th1',
    teacherId: 't1',
    studentId: 'demo-student',
    lastMessageAt: '2026-05-04T18:32:00Z',
    unreadForTeacher: 0,
    unreadForStudent: 1,
  },
  {
    id: 'th2',
    teacherId: 't9',
    studentId: 'demo-student',
    lastMessageAt: '2026-05-03T10:15:00Z',
    unreadForTeacher: 0,
    unreadForStudent: 0,
  },
  {
    id: 'th3',
    teacherId: 't4',
    studentId: 'demo-student',
    lastMessageAt: '2026-05-01T14:22:00Z',
    unreadForTeacher: 1,
    unreadForStudent: 0,
  },
];

export const MESSAGES: Message[] = [
  // Thread 1 — Anna Kovács
  {
    id: 'm1',
    threadId: 'th1',
    fromUserId: 'demo-student',
    body: 'Szia Anna! Érdekelne a matek korrepetálás. 11. osztályos vagyok, a függvények nem mennek.',
    sentAt: '2026-05-04T17:45:00Z',
  },
  {
    id: 'm2',
    threadId: 'th1',
    fromUserId: 't1',
    body: 'Szia! Persze, segítek. Nézz rá a profilomon a szabad időpontokra, és írj egy javaslatot — kezdő óra ingyenes.',
    sentAt: '2026-05-04T18:32:00Z',
  },

  // Thread 2 — Kata Németh
  {
    id: 'm3',
    threadId: 'th2',
    fromUserId: 'demo-student',
    body: 'Szia Kata! C1-es nyelvvizsgára készülnék. Mennyi időt kéne rá szánni szerinted?',
    sentAt: '2026-05-02T20:12:00Z',
  },
  {
    id: 'm4',
    threadId: 'th2',
    fromUserId: 't9',
    body: 'Szia! Ez nagyon függ a kiindulási szinttől. Csináljunk először egy ingyenes szintfelmérőt, utána tudok pontosabb tervet adni.',
    sentAt: '2026-05-03T10:15:00Z',
  },

  // Thread 3 — Péter Szabó
  {
    id: 'm5',
    threadId: 'th3',
    fromUserId: 'demo-student',
    body: 'Szia Péter! Pythonnal kezdenék foglalkozni, teljesen az elejéről. Mennyi idő alatt jutok el oda, hogy egy kis projektet meg tudjak csinálni?',
    sentAt: '2026-05-01T14:22:00Z',
  },
];
