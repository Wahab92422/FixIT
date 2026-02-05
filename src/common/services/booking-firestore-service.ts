/**
 * Booking creation in Firestore.
 * Creates a booking with status 'pending', linked to user and provider.
 */
import type {Booking, BookingStatus} from '../data/models/domain';
import {isBookingStatus} from '../data/models/domain';
import firestore from '@react-native-firebase/firestore';
import Logger from './log-service';

const COLLECTION = 'bookings';
const LOG_TAG = 'booking-firestore-service';
const DEFAULT_STATUS: BookingStatus = 'pending';

export interface CreateBookingInput {
  userId: string;
  providerId: string;
  serviceId?: string;
  startAt: string;
  endAt: string;
  notes?: string;
  address?: string;
}

/**
 * Creates a booking in Firestore with status 'pending'.
 * Linked to user (customer) and provider.
 * @returns The created booking id.
 * @throws Error on Firestore failure.
 */
export async function createBooking(input: CreateBookingInput): Promise<string> {
  const {userId, providerId, serviceId, startAt, endAt, notes, address} = input;
  if (!userId?.trim() || !providerId?.trim()) {
    throw new Error('User and provider are required.');
  }
  const now = new Date().toISOString();
  const data: Omit<Booking, 'id'> = {
    userId: userId.trim(),
    providerId: providerId.trim(),
    serviceId: serviceId?.trim() || undefined,
    status: DEFAULT_STATUS,
    startAt: startAt || now,
    endAt: endAt || now,
    notes: notes?.trim() || undefined,
    address: address?.trim() || undefined,
    createdAt: now,
    updatedAt: now,
  };

  try {
    const ref = await firestore().collection(COLLECTION).add(data);
    return ref.id;
  } catch (e) {
    Logger.log(LOG_TAG, e);
    throw e;
  }
}

/** Map Firestore document to Booking. */
function docToBooking(
  id: string,
  data: Record<string, unknown> | undefined,
): Booking | null {
  if (!data || typeof data.providerId !== 'string' || typeof data.userId !== 'string') return null;
  const d = data as Record<string, unknown>;
  const status = d.status as string;
  if (!isBookingStatus(status)) return null;
  return {
    id,
    userId: d.userId as string,
    providerId: d.providerId as string,
    serviceId: (d.serviceId as string) || undefined,
    status,
    startAt: (d.startAt as string) || '',
    endAt: (d.endAt as string) || '',
    notes: (d.notes as string) || undefined,
    address: (d.address as string) || undefined,
    createdAt: (d.createdAt as string) || undefined,
    updatedAt: (d.updatedAt as string) || undefined,
  };
}

/**
 * Fetch all bookings for a provider. Order by createdAt desc.
 */
export async function getBookingsByProviderId(
  providerId: string,
): Promise<Booking[]> {
  if (!providerId?.trim()) return [];
  try {
    const snapshot = await firestore()
      .collection(COLLECTION)
      .where('providerId', '==', providerId.trim())
      .get();
    const list: Booking[] = [];
    snapshot.forEach(doc => {
      const b = docToBooking(doc.id, doc.data());
      if (b) list.push(b);
    });
    list.sort((a, b) => (b.createdAt ?? '').localeCompare(a.createdAt ?? ''));
    return list;
  } catch (e) {
    Logger.log(LOG_TAG, e);
    return [];
  }
}

/** Allowed status transitions for provider actions: accept (pending→confirmed), complete (→completed). */
const ALLOWED_TRANSITIONS: Record<BookingStatus, BookingStatus[]> = {
  pending: ['confirmed'],
  confirmed: ['in_progress', 'completed'],
  in_progress: ['completed'],
  completed: [],
  cancelled: [],
};

/**
 * Update a booking's status. Only allowed transitions (e.g. pending→confirmed, confirmed/in_progress→completed).
 * @throws Error if transition not allowed or Firestore fails.
 */
export async function updateBookingStatus(
  bookingId: string,
  newStatus: BookingStatus,
): Promise<void> {
  if (!bookingId?.trim()) throw new Error('Booking id is required.');
  const docRef = firestore().collection(COLLECTION).doc(bookingId.trim());
  const doc = await docRef.get();
  if (!doc.exists) throw new Error('Booking not found.');
  const current = (doc.data()?.status as BookingStatus) ?? 'pending';
  const allowed = ALLOWED_TRANSITIONS[current];
  if (!allowed?.includes(newStatus)) {
    throw new Error(`Cannot change status from ${current} to ${newStatus}.`);
  }
  const now = new Date().toISOString();
  try {
    await docRef.update({ status: newStatus, updatedAt: now });
  } catch (e) {
    Logger.log(LOG_TAG, e);
    throw e;
  }
}
