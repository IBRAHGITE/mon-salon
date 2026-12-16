import { Injectable, signal } from '@angular/core';
export type ToastType = 'success' | 'error' | 'info' | 'warning';

export interface Toast {
  id: number;
  type: ToastType;
  message: string;
}
@Injectable({
  providedIn: 'root',
})
export class ToastService {
  private nextId = 0;
  private readonly list = signal<Toast[]>([]);
  readonly toasts = this.list.asReadonly();

  success(message: string) { this.show('success', message); }
  error(message: string) { this.show('error', message, 7000); }
  info(message: string) { this.show('info', message); }
  warning(message: string) { this.show('warning', message, 6000); }

  dismiss(id: number) {
    this.list.update((toasts) => toasts.filter((t) => t.id !== id));
  }

  private show(type: ToastType, message: string, duration = 4500) {
    const id = ++this.nextId;
    this.list.update((toasts) => [...toasts, { id, type, message }]);
    setTimeout(() => this.dismiss(id), duration);
  }
}
