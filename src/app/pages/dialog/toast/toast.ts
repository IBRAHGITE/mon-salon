import { afterRenderEffect, Component, ElementRef, inject, viewChild } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { ToastService, ToastType } from '../services/toast-service';

@Component({
  selector: 'app-toast',
  imports: [MatButtonModule, MatIconModule],
  templateUrl: './toast.html',
  styleUrl: './toast.scss',
})
export class Toast {
  protected readonly service = inject(ToastService);
  private readonly host = viewChild.required<ElementRef<HTMLElement>>('container');

  protected readonly icons: Record<ToastType, string> = {
    success: 'check_circle',
    error: 'error',
    info: 'info',
    warning: 'warning',
  };

  constructor() {
    afterRenderEffect(() => {
      const el = this.host().nativeElement;
      if (!el.showPopover) return;
      const hasToasts = this.service.toasts().length > 0;
      if (el.matches(':popover-open')) el.hidePopover();
      if (hasToasts) el.showPopover();
    });
  }

}
