/**
 * Provider listing from Firestore.
 * Filter by service (category) + city; sort featured first, then by rating.
 */
import type {Provider} from '../data/models/domain';
import firestore from '@react-native-firebase/firestore';
import Logger from './log-service';

const COLLECTION = 'providers';
const LOG_TAG = 'provider-firestore-service';

/** Firestore document shape (may have more fields). */
interface ProviderDoc {
  id: string;
  userId?: string;
  displayName: string;
  email?: string;
  phone?: string;
  avatarUrl?: string;
  services?: Array<{id: string; name: string; durationMinutes?: number; price?: number; description?: string}>;
  verificationStatus?: string;
  isFeatured?: boolean;
  rating?: number;
  city?: string;
  serviceCategoryIds?: string[];
  isAvailable?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

function docToProvider(
  id: string,
  data: Record<string, unknown> | undefined,
): Provider | null {
  if (!data || typeof data.displayName !== 'string') return null;
  const d = data as unknown as ProviderDoc;
  return {
    id,
    userId: d.userId ?? '',
    displayName: d.displayName ?? '',
    email: d.email,
    phone: d.phone,
    avatarUrl: d.avatarUrl,
    services: d.services ?? [],
    verificationStatus: (d.verificationStatus as Provider['verificationStatus']) ?? 'pending',
    isFeatured: Boolean(d.isFeatured),
    rating: d.rating,
    city: d.city,
    serviceCategoryIds: d.serviceCategoryIds,
    isAvailable: Boolean(d.isAvailable),
    createdAt: d.createdAt,
    updatedAt: d.updatedAt,
  };
}

/**
 * Get provider document by linked user id (provider's user account).
 */
export async function getProviderByUserId(userId: string): Promise<Provider | null> {
  if (!userId?.trim()) return null;
  try {
    const snapshot = await firestore()
      .collection(COLLECTION)
      .where('userId', '==', userId.trim())
      .limit(1)
      .get();
    if (snapshot.empty) return null;
    const doc = snapshot.docs[0];
    return docToProvider(doc.id, doc.data());
  } catch (e) {
    Logger.log(LOG_TAG, e);
    return null;
  }
}

/**
 * Update provider availability. Creates field if missing.
 */
export async function setProviderAvailability(
  providerId: string,
  isAvailable: boolean,
): Promise<void> {
  if (!providerId?.trim()) throw new Error('Provider id is required.');
  try {
    await firestore()
      .collection(COLLECTION)
      .doc(providerId.trim())
      .update({ isAvailable, updatedAt: new Date().toISOString() });
  } catch (e) {
    Logger.log(LOG_TAG, e);
    throw e;
  }
}

/**
 * Fetch providers: filter by service category + optional city.
 * Sorted: featured first, then by rating (desc).
 * No UI redesign; client-side sort to avoid composite index.
 */
export async function getProvidersByServiceAndCity(
  serviceCategoryId: string,
  city?: string,
): Promise<Provider[]> {
  try {
    let query = firestore()
      .collection(COLLECTION)
      .where('serviceCategoryIds', 'array-contains', serviceCategoryId);

    if (city != null && city.trim() !== '') {
      query = query.where('city', '==', city.trim());
    }

    const snapshot = await query.get();
    const list: Provider[] = [];
    snapshot.forEach(doc => {
      const p = docToProvider(doc.id, doc.data());
      if (p) list.push(p);
    });

    // Sort: featured first, then by rating (desc)
    list.sort((a, b) => {
      if (a.isFeatured !== b.isFeatured) return a.isFeatured ? -1 : 1;
      const ra = a.rating ?? 0;
      const rb = b.rating ?? 0;
      return rb - ra;
    });

    return list;
  } catch (e) {
    Logger.log(LOG_TAG, e);
    return [];
  }
}
