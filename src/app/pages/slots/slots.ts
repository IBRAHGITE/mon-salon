import { DatePipe } from '@angular/common';
import { Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { MaterialModule } from '../../../../material.module';
import { HttpErrorResponse } from '@angular/common/http';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatDialog } from '@angular/material/dialog';
import { finalize } from 'rxjs';
import { Slot } from '../../core/models';
import { BookingService } from '../../services/booking-service';
import { BookingDialog } from '../dialog/booking-dialog/booking-dialog';
import { ToastService } from '../dialog/services/toast-service';

@Component({
  selector: 'app-slots',
  imports: [DatePipe, MaterialModule],
  templateUrl: './slots.html',
  styleUrl: './slots.scss',
})
export class Slots {
  private readonly bookings = inject(BookingService);
  private readonly dialog = inject(MatDialog);
  private readonly toast = inject(ToastService);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly slots = signal<Slot[]>([]);
  protected readonly loading = signal(false);
  protected readonly failed = signal(false);
  protected readonly onlyAvailable = signal(false);

  protected readonly days = computed(() => {
    const groups = new Map<string, Slot[]>();
    for (const slot of this.slots()) {
      if (this.onlyAvailable() && !slot.available) continue;
      groups.set(slot.date, [...(groups.get(slot.date) ?? []), slot]);
    }
    return [...groups].map(([date, slots]) => ({
      date,
      slots,
      free: slots.filter((s) => s.available).length,
    }));
  });

  constructor() {
    this.load();
  }

  protected load() {
    this.loading.set(true);
    this.failed.set(false);
    this.bookings
      .getSlots()
      .pipe(takeUntilDestroyed(this.destroyRef), finalize(() => this.loading.set(false)))
      .subscribe({
        next: (slots) => this.slots.set(slots),
        error: (err: HttpErrorResponse) => {
          this.failed.set(true);
          this.toast.error(err.error.message);
        },
      });
  }

  protected book(slot: Slot) {
    this.dialog
      .open(BookingDialog, { data: slot, width: '440px', maxWidth: '95vw' })
      .afterClosed()
      .subscribe((reload) => {
        if (reload) this.load();
      });
  }
}
