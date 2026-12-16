export interface Slot {
  id: number;
  date: string;
  time: string; 
  available: boolean;
}

export interface Booking {
  id: number;
  name: string;
  email: string;
  slot_id: number;
  created_at: string;
  slot: { id: number; date: string; time: string };
}

export interface BookingPayload {
  name: string;
  email: string;
  slot_id: number;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}
