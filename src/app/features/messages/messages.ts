import {
  Component,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Title } from '@angular/platform-browser';
import {
  NavigationEnd,
  Router,
  RouterOutlet,
} from '@angular/router';
import { filter, map, startWith } from 'rxjs';
import { Thread } from '../../core/models/message';
import { AuthService } from '../../core/services/auth.service';
import { MockApiService } from '../../core/services/mock-api.service';
import { Icon } from '../../shared/components/icon/icon';
import { Skeleton } from '../../shared/components/skeleton/skeleton';
import { ThreadListItem } from './components/thread-list-item/thread-list-item';

@Component({
  selector: 'app-messages',
  imports: [Icon, RouterOutlet, Skeleton, ThreadListItem],
  templateUrl: './messages.html',
  styleUrl: './messages.scss',
  host: {
    '[attr.thread-open]': 'threadOpen() ? "" : null',
  },
})
export class Messages {
  private readonly api = inject(MockApiService);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  protected readonly threads = signal<Thread[]>([]);
  protected readonly loading = signal(true);
  protected readonly previews = signal<Record<string, string>>({});

  protected readonly threadOpen = toSignal(
    this.router.events.pipe(
      filter((e) => e instanceof NavigationEnd),
      startWith(null),
      map(() => /^\/uzenetek\/[^/?]+/.test(this.router.url)),
    ),
    { initialValue: /^\/uzenetek\/[^/?]+/.test(this.router.url) },
  );

  protected readonly isEmpty = computed(
    () => !this.loading() && this.threads().length === 0,
  );

  constructor() {
    inject(Title).setTitle('Üzenetek — Besi');
    effect(() => {
      const u = this.auth.currentUser();
      if (u) this.load(u.id);
    });
  }

  private async load(userId: string) {
    this.loading.set(true);
    const ts = await this.api.getThreadsForUser(userId);
    this.threads.set(ts);
    const map: Record<string, string> = {};
    for (const t of ts) {
      const msgs = await this.api.getMessages(t.id);
      const last = msgs[msgs.length - 1];
      map[t.id] = last?.body ?? 'Üzenj neki bátran.';
    }
    this.previews.set(map);
    this.loading.set(false);
  }

  protected previewFor(threadId: string): string {
    return this.previews()[threadId] ?? '';
  }
}
