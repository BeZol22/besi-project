import { isPlatformBrowser } from '@angular/common';
import {
  AfterViewChecked,
  Component,
  ElementRef,
  PLATFORM_ID,
  computed,
  effect,
  inject,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  Message,
  Thread as ThreadModel,
} from '../../../core/models/message';
import { Teacher } from '../../../core/models/teacher';
import { AuthService } from '../../../core/services/auth.service';
import { MockApiService } from '../../../core/services/mock-api.service';
import { Avatar } from '../../../shared/components/avatar/avatar';
import { Icon } from '../../../shared/components/icon/icon';
import { Composer } from '../components/composer/composer';
import { MessageBubble } from '../components/message-bubble/message-bubble';

@Component({
  selector: 'app-thread',
  imports: [Avatar, Composer, Icon, MessageBubble, RouterLink],
  templateUrl: './thread.html',
  styleUrl: './thread.scss',
})
export class Thread implements AfterViewChecked {
  private readonly api = inject(MockApiService);
  private readonly auth = inject(AuthService);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly isBrowser = isPlatformBrowser(this.platformId);

  readonly threadId = input.required<string>();

  protected readonly thread = signal<ThreadModel | null>(null);
  protected readonly teacher = signal<Teacher | null>(null);
  protected readonly messages = signal<Message[]>([]);
  protected readonly loading = signal(true);
  protected readonly sending = signal(false);

  private readonly messagesEnd = viewChild<ElementRef<HTMLDivElement>>(
    'messagesEnd',
  );
  private shouldScroll = false;

  protected readonly userId = computed(() => this.auth.currentUser()?.id);

  protected readonly fullName = computed(() => {
    const t = this.teacher();
    return t ? `${t.lastName} ${t.firstName}` : '';
  });

  constructor() {
    effect(() => {
      const id = this.threadId();
      this.load(id);
    });
  }

  ngAfterViewChecked() {
    if (this.shouldScroll && this.isBrowser) {
      this.messagesEnd()?.nativeElement.scrollIntoView({ behavior: 'auto' });
      this.shouldScroll = false;
    }
  }

  private async load(id: string) {
    this.loading.set(true);
    const t = await this.api.getThread(id);
    this.thread.set(t);
    if (t) {
      this.teacher.set(this.api.getTeacherById(t.teacherId) ?? null);
      const msgs = await this.api.getMessages(id);
      this.messages.set(msgs);
      const u = this.auth.currentUser();
      if (u) this.api.markThreadRead(id, u.id);
    } else {
      this.teacher.set(null);
      this.messages.set([]);
    }
    this.loading.set(false);
    this.shouldScroll = true;
  }

  protected async onSend(body: string) {
    const t = this.thread();
    const u = this.auth.currentUser();
    if (!t || !u) return;
    this.sending.set(true);
    const msg = await this.api.sendMessage(t.id, u.id, body);
    this.messages.update((arr) => [...arr, msg]);
    this.sending.set(false);
    this.shouldScroll = true;
  }
}
