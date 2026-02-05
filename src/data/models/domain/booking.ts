/**
 * FixIT booking domain types: status lifecycle.
 */

/** Per-date count for calendar marking (e.g. number of bookings on a day). */
export interface BookingCounts {
  date: string;
  count: number;
}

/** Booking status lifecycle. */
export type BookingStatus =
  | 'pending'
  | 'confirmed'
  | 'in_progress'
  | 'completed'
  | 'cancelled';

/**
 * Booking: links User (customer) and Provider, with status lifecycle.
 */
export interface Booking {
  id: string;
  /** Customer user id. */
  userId: string;
  /** Provider id (domain Provider). */
  providerId: string;
  /** Optional provider service id. */
  serviceId?: string;
  status: BookingStatus;
  /** Scheduled start (ISO string or timestamp). */
  startAt: string;
  /** Scheduled end (ISO string or timestamp). */
  endAt: string;
  /** Optional notes from customer. */
  notes?: string;
  /** Optional address or location. */
  address?: string;
  createdAt?: string;
  updatedAt?: string;
}

/** Type guard: narrow string to BookingStatus. */
export function isBookingStatus(s: string): s is BookingStatus {
  return [
    'pending',
    'confirmed',
    'in_progress',
    'completed',
    'cancelled',
  ].includes(s);
}
