import { Component, computed, inject, input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Thread } from '../../../../core/models/message';
import { Teacher } from '../../../../core/models/teacher';
import { MockApiService } from '../../../../core/services/mock-api.service';
import { Avatar } from '../../../../shared/components/avatar/avatar';
import { Badge } from '../../../../shared/components/badge/badge';

@Component({
  selector: 'app-thread-list-item',
  imports: [Avatar, Badge, RouterLink, RouterLinkActive],
  templateUrl: './thread-list-item.html',
  styleUrl: './thread-list-item.scss',
})
export class ThreadListItem {
  private readonly api = inject(MockApiService);

  readonly thread = input.required<Thread>();
  readonly preview = input<string>('');

  protected readonly teacher = computed<Teacher | undefined>(() =>
    this.api.getTeacherById(this.thread().teacherId),
  );

  protected readonly fullName = computed(() => {
    const t = this.teacher();
    return t ? `${t.lastName} ${t.firstName}` : 'Ismeretlen';
  });

  protected readonly timeLabel = computed(() => {
    const iso = this.thread().lastMessageAt;
    const date = new Date(iso);
    const now = new Date();
    const sameDay = date.toDateString() === now.toDateString();
    if (sameDay) {
      return date.toLocaleString('hu-HU', {
        hour: '2-digit',
        minute: '2-digit',
      });
    }
    const diffDays = Math.floor(
      (now.getTime() - date.getTime()) / 86400000,
    );
    if (diffDays === 1) return 'tegnap';
    if (diffDays < 7) return `${diffDays} napja`;
    return date.toLocaleDateString('hu-HU', {
      month: 'short',
      day: 'numeric',
    });
  });
}
