import { Injectable, signal } from '@angular/core';

export type ToastVariant = 'success' | 'error' | 'warning' | 'info';

export interface Toast {
  id: string;
  variant: ToastVariant;
  message: string;
}

@Injectable({ providedIn: 'root' })
export class ToastService {
  readonly toasts = signal<Toast[]>([]);

  show(message: string, variant: ToastVariant = 'info', duration = 4000) {
    const id = Math.random().toString(36).slice(2);
    this.toasts.update((t) => [...t, { id, variant, message }]);
    if (duration > 0) {
      setTimeout(() => this.dismiss(id), duration);
    }
  }

  dismiss(id: string) {
    this.toasts.update((t) => t.filter((x) => x.id !== id));
  }

  success(msg: string, duration?: number) {
    this.show(msg, 'success', duration);
  }

  error(msg: string, duration?: number) {
    this.show(msg, 'error', duration);
  }

  warning(msg: string, duration?: number) {
    this.show(msg, 'warning', duration);
  }

  info(msg: string, duration?: number) {
    this.show(msg, 'info', duration);
  }
}
