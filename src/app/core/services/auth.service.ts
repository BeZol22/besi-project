import { isPlatformBrowser } from '@angular/common';
import {
  Injectable,
  PLATFORM_ID,
  computed,
  inject,
  signal,
} from '@angular/core';
import { User, UserRole } from '../models/user';
import { MockApiService } from './mock-api.service';

const STORAGE_KEY = 'besi-auth';

export interface RegisterData {
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly api = inject(MockApiService);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly isBrowser = isPlatformBrowser(this.platformId);

  readonly currentUser = signal<User | null>(this.loadFromStorage());
  readonly isAuthenticated = computed(() => this.currentUser() !== null);
  readonly isStudent = computed(() => this.currentUser()?.role === 'student');
  readonly isTeacher = computed(() => this.currentUser()?.role === 'teacher');

  async login(email: string, password: string): Promise<User> {
    const user = await this.api.login(email, password);
    this.setCurrentUser(user);
    return user;
  }

  async register(data: RegisterData): Promise<User> {
    const user = await this.api.register(data);
    this.setCurrentUser(user);
    return user;
  }

  setCurrentUser(user: User | null) {
    this.currentUser.set(user);
    if (!this.isBrowser) return;
    try {
      if (user) localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
      else localStorage.removeItem(STORAGE_KEY);
    } catch {
      // localStorage may be unavailable (private mode, quota); fail silently
    }
  }

  updateUser(patch: Partial<User>) {
    const current = this.currentUser();
    if (!current) return;
    this.setCurrentUser({ ...current, ...patch });
  }

  logout() {
    this.setCurrentUser(null);
  }

  private loadFromStorage(): User | null {
    if (!this.isBrowser) return null;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as User) : null;
    } catch {
      return null;
    }
  }
}
