/**
 * Provider profile in Firestore. Single Provider domain model.
 */
import firestore from '@react-native-firebase/firestore';
import type { Provider } from '../data/models/domain';
import Logger from './log-service';

const COLLECTION = 'providers';
const LOG_TAG = 'provider-firestore-service';

/** Firestore document shape; must include uid for security rules. */
interface ProviderDoc {
  uid: string;
  fullName: string;
  phoneNumber: string;
  email: string;
  city: string;
  area?: string;
  services: string[];
  experienceYears: number;
  profileImage?: string;
  cnicNumber?: string;
  rating: number;
  totalReviews: number;
  isVerified: boolean;
  isFeatured: boolean;
  availability: boolean;
  location?: { latitude: number; longitude: number };
  role: 'provider';
  createdAt: string;
  updatedAt?: string;
  onboardingComplete?: boolean;
}

function docToProvider(id: string, data: Record<string, unknown> | undefined): Provider | null {
  if (!data || typeof data.fullName !== 'string') return null;
  const d = data as unknown as ProviderDoc;
  return {
    id,
    uid: d.uid ?? '',
    fullName: d.fullName ?? '',
    phoneNumber: d.phoneNumber ?? '',
    email: d.email ?? '',
    city: d.city ?? '',
    area: d.area,
    services: Array.isArray(d.services) ? d.services : [],
    experienceYears: typeof d.experienceYears === 'number' ? d.experienceYears : 0,
    profileImage: d.profileImage,
    cnicNumber: d.cnicNumber,
    rating: typeof d.rating === 'number' ? d.rating : 0,
    totalReviews: typeof d.totalReviews === 'number' ? d.totalReviews : 0,
    isVerified: Boolean(d.isVerified),
    isFeatured: Boolean(d.isFeatured),
    availability: Boolean(d.availability),
    location: d.location,
    role: 'provider',
    createdAt: d.createdAt ?? '',
    updatedAt: d.updatedAt,
    onboardingComplete: Boolean(d.onboardingComplete),
  };
}

export interface CreateProviderProfileInput {
  uid: string;
  fullName: string;
  phoneNumber: string;
  email: string;
  city: string;
  area?: string;
  services?: string[];
  experienceYears?: number;
  profileImage?: string;
  cnicNumber?: string;
}

/**
 * Create a provider profile. Sets uid for Firestore rules.
 * @returns The created provider document id.
 */
export async function createProviderProfile(input: CreateProviderProfileInput): Promise<string> {
  const {
    uid,
    fullName,
    phoneNumber,
    email,
    city,
    area,
    services,
    experienceYears,
    profileImage,
    cnicNumber,
  } = input;
  if (!uid?.trim()) throw new Error('Firebase Auth UID (uid) is required.');
  if (!fullName?.trim()) throw new Error('Full name is required.');
  if (!phoneNumber?.trim()) throw new Error('Phone number is required.');
  if (!city?.trim()) throw new Error('City is required.');
  if (!email?.trim()) throw new Error('Email is required.');
  const id = uid.trim();
  const now = new Date().toISOString();
  const data: ProviderDoc = {
    uid: uid.trim(),
    fullName: fullName.trim(),
    phoneNumber: phoneNumber.trim(),
    email: email.trim(),
    city: city.trim(),
    area: area?.trim() || '',
    services: services ?? [],
    experienceYears: experienceYears ?? 0,
    profileImage: profileImage?.trim() || '',
    cnicNumber: cnicNumber?.trim() || '',
    rating: 0,
    totalReviews: 0,
    isVerified: false,
    isFeatured: false,
    availability: true,
    role: 'provider',
    createdAt: now,
    updatedAt: now,
    onboardingComplete: false,
  };
  try {
    await firestore().collection(COLLECTION).doc(id).set(data);
    return id;
  } catch (e) {
    Logger.log(LOG_TAG, e);
    throw e;
  }
}

export interface UpdateProviderProfileInput {
  fullName?: string;
  phoneNumber?: string;
  email?: string;
  city?: string;
  area?: string;
  services?: string[];
  experienceYears?: number;
  profileImage?: string;
  cnicNumber?: string;
  isVerified?: boolean;
  isFeatured?: boolean;
  availability?: boolean;
  location?: { latitude: number; longitude: number };
  onboardingComplete?: boolean;
}

/**
 * Update provider profile. Only provided fields are updated.
 */
export async function updateProviderProfile(
  providerId: string,
  input: UpdateProviderProfileInput,
): Promise<void> {
  if (!providerId?.trim()) throw new Error('Provider id is required.');
  const updates: Record<string, unknown> = {
    updatedAt: new Date().toISOString(),
  };
  if (input.fullName !== undefined) updates.fullName = input.fullName.trim();
  if (input.phoneNumber !== undefined) updates.phoneNumber = input.phoneNumber.trim();
  if (input.email !== undefined) updates.email = input.email?.trim() || undefined;
  if (input.city !== undefined) updates.city = input.city?.trim() || undefined;
  if (input.area !== undefined) updates.area = input.area?.trim() || undefined;
  if (input.services !== undefined) updates.services = input.services;
  if (input.experienceYears !== undefined) updates.experienceYears = input.experienceYears;
  if (input.profileImage !== undefined)
    updates.profileImage = input.profileImage?.trim() || undefined;
  if (input.cnicNumber !== undefined) updates.cnicNumber = input.cnicNumber?.trim() || undefined;
  if (input.isVerified !== undefined) updates.isVerified = input.isVerified;
  if (input.isFeatured !== undefined) updates.isFeatured = input.isFeatured;
  if (input.availability !== undefined) updates.availability = input.availability;
  if (input.location !== undefined) updates.location = input.location;
  if (input.onboardingComplete !== undefined) updates.onboardingComplete = input.onboardingComplete;
  if (Object.keys(updates).length <= 1) return;
  try {
    await firestore().collection(COLLECTION).doc(providerId.trim()).update(updates);
  } catch (e) {
    Logger.log(LOG_TAG, e);
    throw e;
  }
}

/**
 * Get provider by Firebase Auth UID (uid field).
 */
export async function getProviderByUserId(userId: string): Promise<Provider | null> {
  if (!userId?.trim()) return null;
  try {
    const doc = await firestore().collection(COLLECTION).doc(userId.trim()).get();
    if (!doc.exists) return null;
    return docToProvider(doc.id, doc.data());
  } catch (e) {
    Logger.log(LOG_TAG, e);
    return null;
  }
}

/**
 * Update provider availability.
 */
export async function setProviderAvailability(
  providerId: string,
  availability: boolean,
): Promise<void> {
  if (!providerId?.trim()) throw new Error('Provider id is required.');
  try {
    await firestore()
      .collection(COLLECTION)
      .doc(providerId.trim())
      .update({ availability, updatedAt: new Date().toISOString() });
  } catch (e) {
    Logger.log(LOG_TAG, e);
    throw e;
  }
}

/**
 * Fetch providers: filter by service (array-contains) + optional city. Sorted: featured first, then by rating.
 */
export async function getProvidersByServiceAndCity(
  serviceIdOrName: string,
  city?: string,
): Promise<Provider[]> {
  try {
    let query = firestore()
      .collection(COLLECTION)
      .where('services', 'array-contains', serviceIdOrName);

    if (city != null && city.trim() !== '') {
      query = query.where('city', '==', city.trim());
    }

    const snapshot = await query.get();
    const list: Provider[] = [];
    snapshot.forEach(doc => {
      const p = docToProvider(doc.id, doc.data());
      if (p) list.push(p);
    });

    list.sort((a, b) => {
      if (a.isFeatured !== b.isFeatured) return a.isFeatured ? -1 : 1;
      return b.rating - a.rating;
    });

    return list;
  } catch (e) {
    Logger.log(LOG_TAG, e);
    return [];
  }
}
