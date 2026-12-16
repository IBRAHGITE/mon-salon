import { Component, inject, signal } from '@angular/core';
import { MaterialModule } from '../../../../material.module';
import { DatePipe, SlicePipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { MatDialog } from '@angular/material/dialog';
import { finalize } from 'rxjs';
import { Booking } from '../../core/models';
import { BookingService } from '../../services/booking-service';
import { ToastService } from '../dialog/services/toast-service';
import { EmailDialog } from './email-dialog';

@Component({
  selector: 'app-bookings',
  imports: [DatePipe, SlicePipe, MaterialModule],
  templateUrl: './bookings.html',
  styleUrl: './bookings.scss',
})
export class Bookings {
  private readonly service = inject(BookingService);
  private readonly dialog = inject(MatDialog);
  private readonly toast = inject(ToastService);

  protected readonly email = signal('');
  protected readonly bookings = signal<Booking[]>([]);
  protected readonly loading = signal(false);

  protected search() {
    this.dialog
      .open<EmailDialog, string, string>(EmailDialog, {
        data: this.email(), width: '420px', maxWidth: '95vw',
      })
      .afterClosed()
      .subscribe((email) => {
        if (email) this.load(email);
      });
  }

  private load(email: string) {
    this.email.set(email);
    this.bookings.set([]);
    this.loading.set(true);
    this.service
      .getBookings(email)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (bookings) => {
          this.bookings.set(bookings);
          if (!bookings.length) this.toast.info('Aucune réservation pour cette adresse.');
        },
        error: (err) => this.toast.error(err.error.message),
      });
  }
}
