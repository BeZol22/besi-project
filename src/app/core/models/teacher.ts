import { Level } from './level';

export interface TeacherSubject {
  subjectId: string;
  levels: Level[];
}

export interface Teacher {
  id: string;
  slug: string;
  firstName: string;
  lastName: string;
  email: string;
  photoUrl: string;
  bio: string;
  hourlyRateMin: number;
  hourlyRateMax: number;
  subjects: TeacherSubject[];
  cities: string[];
  online: boolean;
  languages: string[];
  qualifications: string[];
  memberSince: string;
  lastActive: string;
  responseTimeHours: number;
  subscriptionActive: boolean;
}

export type EffectiveTier = 'premium' | 'free';
