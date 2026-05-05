import { Component, inject } from '@angular/core';
import { Icon } from '../icon/icon';
import { IconName } from '../icon/icon-registry';
import { ToastService, ToastVariant } from '../../services/toast.service';

const ICON_FOR: Record<ToastVariant, IconName> = {
  success: 'check-circle',
  error: 'x-circle',
  warning: 'alert-circle',
  info: 'info',
};

@Component({
  selector: 'app-toast-container',
  imports: [Icon],
  templateUrl: './toast-container.html',
  styleUrl: './toast-container.scss',
})
export class ToastContainer {
  protected readonly toastService = inject(ToastService);
  protected readonly toasts = this.toastService.toasts;

  protected iconFor(variant: ToastVariant): IconName {
    return ICON_FOR[variant];
  }

  protected dismiss(id: string) {
    this.toastService.dismiss(id);
  }
}
