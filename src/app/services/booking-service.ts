import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import { Slot, ApiResponse, BookingPayload, Booking } from '../core/models';
import { environment } from '../../environments/environment.developpement';
@Injectable({
  providedIn: 'root',
})
export class BookingService {
  private readonly http = inject(HttpClient);
  private readonly url = environment.apiUrl;

  getSlots(): Observable<Slot[]> {
    return this.http.get<ApiResponse<Slot[]>>(`${this.url}V1/slots`).pipe(map((res) => res.data));
  }

  createBooking(payload: BookingPayload): Observable<ApiResponse<Booking>> {
    return this.http.post<ApiResponse<Booking>>(`${this.url}V1/bookings`, payload);
  }

  getBookings(email: string): Observable<Booking[]> {
    // Accepte un tableau brut ou l'enveloppe { success, message, data }.
    return this.http
      .get<Booking[] | ApiResponse<Booking[]>>(`${this.url}V1/bookings`, { params: { email } })
      .pipe(map((res) => (Array.isArray(res) ? res : res.data)));
  }
}
