import { Component, inject } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-email-dialog',
  imports: [
    ReactiveFormsModule, MatButtonModule, MatDialogModule, MatFormFieldModule,
    MatIconModule, MatInputModule,
  ],
  template: `
    <h2 mat-dialog-title>Retrouver mes réservations</h2>
    <form (submit)="$event.preventDefault(); submit()" novalidate>
      <mat-dialog-content>
        <mat-form-field appearance="outline" class="w-100 mt-1">
          <mat-label>Adresse e-mail</mat-label>
          <input matInput type="email" [formControl]="email" autocomplete="email" />
          <mat-icon matSuffix>mail</mat-icon>
          <mat-error>Saisissez une adresse e-mail valide.</mat-error>
        </mat-form-field>
      </mat-dialog-content>
      <mat-dialog-actions align="end">
        <button matButton type="button" mat-dialog-close>Annuler</button>
        <button matButton="filled" type="submit">
          <mat-icon>search</mat-icon>
          Rechercher
        </button>
      </mat-dialog-actions>
    </form>
  `,
})
export class EmailDialog {
  private readonly ref = inject<MatDialogRef<EmailDialog, string>>(MatDialogRef);
  protected readonly email = new FormControl(inject<string>(MAT_DIALOG_DATA), {
    nonNullable: true,
    validators: [Validators.required, Validators.email],
  });

  protected submit() {
    if (this.email.invalid) {
      this.email.markAsTouched();
      return;
    }
    this.ref.close(this.email.value.trim());
  }
}
