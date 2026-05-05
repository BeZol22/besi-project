import { Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-message-bubble',
  templateUrl: './message-bubble.html',
  styleUrl: './message-bubble.scss',
  host: {
    '[attr.own]': 'own() ? "" : null',
  },
})
export class MessageBubble {
  readonly body = input.required<string>();
  readonly sentAt = input.required<string>();
  readonly own = input<boolean>(false);

  protected readonly timeLabel = computed(() => {
    const d = new Date(this.sentAt());
    return d.toLocaleString('hu-HU', {
      hour: '2-digit',
      minute: '2-digit',
    });
  });
}
