import { isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, inject } from '@angular/core';
import { CATEGORIES } from '../mock/categories.mock';
import { CITIES } from '../mock/cities.mock';
import { MESSAGES, THREADS } from '../mock/messages.mock';
import { SUBJECTS } from '../mock/subjects.mock';
import { TEACHERS } from '../mock/teachers.mock';
import { Message, Thread } from '../models/message';
import { SearchFilters, SearchResult } from '../models/search';
import { Teacher } from '../models/teacher';
import { User, UserRole } from '../models/user';
import { PlatformStateService } from './platform-state.service';

const SIMULATED_DELAY_MS = 300;
const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

@Injectable({ providedIn: 'root' })
export class MockApiService {
  private readonly platformState = inject(PlatformStateService);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly isBrowser = isPlatformBrowser(this.platformId);

  private threads: Thread[] = THREADS.map((t) => ({ ...t }));
  private messages: Message[] = MESSAGES.map((m) => ({ ...m }));

  readonly categories = CATEGORIES;
  readonly subjects = SUBJECTS;
  readonly cities = CITIES;

  private async maybeDelay() {
    if (this.isBrowser) await sleep(SIMULATED_DELAY_MS);
  }

  async searchTeachers(filters: SearchFilters): Promise<SearchResult> {
    await this.maybeDelay();

    let results = [...TEACHERS];

    if (filters.query) {
      const q = filters.query.toLowerCase().trim();
      results = results.filter((t) => {
        const fullName = `${t.lastName} ${t.firstName}`.toLowerCase();
        if (fullName.includes(q)) return true;
        if (t.bio.toLowerCase().includes(q)) return true;
        return t.subjects.some((s) => {
          const subj = SUBJECTS.find((x) => x.id === s.subjectId);
          return subj?.name.toLowerCase().includes(q) ?? false;
        });
      });
    }

    if (filters.subjectIds?.length) {
      const wanted = new Set(filters.subjectIds);
      results = results.filter((t) =>
        t.subjects.some((s) => wanted.has(s.subjectId)),
      );
    }

    if (filters.cityIds?.length) {
      const wanted = new Set(filters.cityIds);
      results = results.filter((t) => {
        if (t.cities.some((c) => wanted.has(c))) return true;
        return t.cities.some((c) => {
          const city = CITIES.find((x) => x.id === c);
          return !!city?.parentId && wanted.has(city.parentId);
        });
      });
    }

    if (filters.online === true) {
      results = results.filter((t) => t.online);
    }

    if (filters.levels?.length) {
      const wanted = new Set(filters.levels);
      results = results.filter((t) =>
        t.subjects.some((s) => s.levels.some((l) => wanted.has(l))),
      );
    }

    if (filters.priceMin !== undefined) {
      results = results.filter((t) => t.hourlyRateMax >= filters.priceMin!);
    }

    if (filters.priceMax !== undefined) {
      results = results.filter((t) => t.hourlyRateMin <= filters.priceMax!);
    }

    const sort = filters.sort ?? 'relevance';
    if (sort === 'price-asc') {
      results.sort((a, b) => a.hourlyRateMin - b.hourlyRateMin);
    } else if (sort === 'price-desc') {
      results.sort((a, b) => b.hourlyRateMin - a.hourlyRateMin);
    } else if (sort === 'newest') {
      results.sort((a, b) => b.memberSince.localeCompare(a.memberSince));
    } else if (!this.platformState.isLaunchPhase()) {
      // Relevance, post-launch: free tier sinks
      results.sort((a, b) => {
        const aFree = a.subscriptionActive ? 0 : 1;
        const bFree = b.subscriptionActive ? 0 : 1;
        return aFree - bFree;
      });
    }

    const total = results.length;
    const page = filters.page ?? 1;
    const pageSize = filters.pageSize ?? 12;
    const slice = results.slice((page - 1) * pageSize, page * pageSize);

    return { teachers: slice, total, page, pageSize };
  }

  async getTeacherBySlug(slug: string): Promise<Teacher | null> {
    await this.maybeDelay();
    return TEACHERS.find((t) => t.slug === slug) ?? null;
  }

  getAllTeacherSlugs(): string[] {
    return TEACHERS.map((t) => t.slug);
  }

  async getFeaturedTeachers(limit = 6): Promise<Teacher[]> {
    await this.maybeDelay();
    return TEACHERS.slice(0, limit);
  }

  async getThreadsForUser(userId: string): Promise<Thread[]> {
    await this.maybeDelay();
    return this.threads
      .filter((t) => t.studentId === userId || t.teacherId === userId)
      .sort((a, b) => b.lastMessageAt.localeCompare(a.lastMessageAt));
  }

  async getThread(id: string): Promise<Thread | null> {
    await this.maybeDelay();
    return this.threads.find((t) => t.id === id) ?? null;
  }

  async getMessages(threadId: string): Promise<Message[]> {
    await this.maybeDelay();
    return this.messages
      .filter((m) => m.threadId === threadId)
      .sort((a, b) => a.sentAt.localeCompare(b.sentAt));
  }

  async sendMessage(
    threadId: string,
    fromUserId: string,
    body: string,
  ): Promise<Message> {
    await this.maybeDelay();
    const msg: Message = {
      id: `m_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      threadId,
      fromUserId,
      body,
      sentAt: new Date().toISOString(),
    };
    this.messages.push(msg);

    const thread = this.threads.find((t) => t.id === threadId);
    if (thread) {
      thread.lastMessageAt = msg.sentAt;
      if (fromUserId === thread.studentId) thread.unreadForTeacher++;
      else thread.unreadForStudent++;
    }
    return msg;
  }

  async login(email: string, _password: string): Promise<User> {
    await this.maybeDelay();
    if (email === 'demo@besi.hu') {
      return {
        id: 'demo-student',
        email,
        firstName: 'Demo',
        lastName: 'Diák',
        role: 'student',
      };
    }
    return {
      id: `u_${email}`,
      email,
      firstName: 'Demo',
      lastName: 'Felhasználó',
      role: 'student',
    };
  }

  async findOrCreateThread(
    teacherId: string,
    studentId: string,
  ): Promise<Thread> {
    await this.maybeDelay();
    let thread = this.threads.find(
      (t) => t.teacherId === teacherId && t.studentId === studentId,
    );
    if (!thread) {
      thread = {
        id: `th_${Date.now()}`,
        teacherId,
        studentId,
        lastMessageAt: new Date().toISOString(),
        unreadForTeacher: 0,
        unreadForStudent: 0,
      };
      this.threads.push(thread);
    }
    return thread;
  }

  getTeacherById(id: string): Teacher | undefined {
    return TEACHERS.find((t) => t.id === id);
  }

  markThreadRead(threadId: string, asUserId: string) {
    const thread = this.threads.find((t) => t.id === threadId);
    if (!thread) return;
    if (asUserId === thread.studentId) thread.unreadForStudent = 0;
    else if (asUserId === thread.teacherId) thread.unreadForTeacher = 0;
  }

  async register(data: {
    email: string;
    firstName: string;
    lastName: string;
    role: UserRole;
  }): Promise<User> {
    await this.maybeDelay();
    return {
      id: `u_${data.email}`,
      email: data.email,
      firstName: data.firstName,
      lastName: data.lastName,
      role: data.role,
    };
  }
}
