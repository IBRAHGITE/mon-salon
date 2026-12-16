import { MaterialModule } from './../../../../../material.module';
import { DatePipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { extractError } from '../../../api-error';
import { finalize } from 'rxjs';
import { BookingService } from '../../../services/booking-service';
import { Slot } from '../../../core/models';
import { ToastService } from '../services/toast-service';

@Component({
  selector: 'app-booking-dialog',
  imports: [ReactiveFormsModule, DatePipe, MaterialModule],
  templateUrl: './booking-dialog.html',
  styleUrl: './booking-dialog.scss',
})
export class BookingDialog {
  protected readonly slot = inject<Slot>(MAT_DIALOG_DATA);
  private readonly ref = inject<MatDialogRef<BookingDialog, boolean>>(MatDialogRef);
  private readonly bookings = inject(BookingService);
  private readonly toast = inject(ToastService);

  protected readonly saving = signal(false);
  protected readonly form = inject(NonNullableFormBuilder).group({
    name: ['', [Validators.required, Validators.pattern(/.*\S.*/), Validators.maxLength(100)]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(150)]],
  });

  protected submit() {
    if (this.form.invalid || this.saving()) {
      this.form.markAllAsTouched();
      return;
    }
    const { name, email } = this.form.getRawValue();
    this.saving.set(true);
    this.ref.disableClose = true;

    this.bookings
      .createBooking({ name: name.trim(), email: email.trim(), slot_id: this.slot.id })
      .pipe(finalize(() => {
        this.saving.set(false);
        this.ref.disableClose = false;
      }))
      .subscribe({
        next: (res) => {
          this.toast.success(res.message);
          this.ref.close(true);
        },
        error: (err) => {
          this.toast.error(err.error.message || 'Une erreur s\'est produite');
          // Créneau pris entre-temps : on ferme et on rafraîchit la liste.
          const taken = err.status === 409 || !!err.error?.errors?.slot_id;
          if (taken) this.ref.close(true);
        },
      });
  }

}
