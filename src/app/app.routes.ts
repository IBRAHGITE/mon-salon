import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/slots/slots').then(m => m.Slots),
    title: 'Créneaux · Mon Salon',
  },
  {
    path: 'reservations',
    loadComponent: () => import('./pages/bookings/bookings').then(m => m.Bookings),
    title: 'Mes réservations · Mon Salon',
  },
  { path: '**', redirectTo: '' },
];
