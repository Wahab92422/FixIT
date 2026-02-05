/**
 * Customer profile in Firestore. Single Customer domain model.
 * Document id = Firebase Auth UID (uid).
 */
import type {Customer} from '../data/models/domain';
import firestore from '@react-native-firebase/firestore';
import Logger from './log-service';

const COLLECTION = 'customers';
const LOG_TAG = 'customer-firestore-service';

/** Firestore document shape. */
interface CustomerDoc {
  uid: string;
  fullName: string;
  phoneNumber: string;
  email?: string;
  city: string;
  area?: string;
  profileImage?: string;
  role: 'customer';
  isBlocked: boolean;
  createdAt: string;
  updatedAt?: string;
}

function docToCustomer(
  id: string,
  data: Record<string, unknown> | undefined,
): Customer | null {
  if (!data || typeof data.fullName !== 'string') return null;
  const d = data as unknown as CustomerDoc;
  return {
    id,
    uid: d.uid ?? id,
    fullName: d.fullName ?? '',
    phoneNumber: d.phoneNumber ?? '',
    email: d.email,
    city: d.city ?? '',
    area: d.area,
    profileImage: d.profileImage,
    role: 'customer',
    isBlocked: Boolean(d.isBlocked),
    createdAt: d.createdAt ?? '',
    updatedAt: d.updatedAt,
  };
}

export interface CreateCustomerProfileInput {
  uid: string;
  fullName: string;
  phoneNumber: string;
  email?: string;
  city: string;
  area?: string;
  profileImage?: string;
}

/**
 * Create a customer profile. Document id = uid.
 * Fails if a profile for this uid already exists.
 */
export async function createCustomerProfile(
  input: CreateCustomerProfileInput,
): Promise<string> {
  const {uid, fullName, phoneNumber, email, city, area, profileImage} = input;
  if (!uid?.trim()) throw new Error('User id (uid) is required.');
  if (!fullName?.trim()) throw new Error('Full name is required.');
  if (!phoneNumber?.trim()) throw new Error('Phone number is required.');
  if (!city?.trim()) throw new Error('City is required.');
  const id = uid.trim();
  const now = new Date().toISOString();
  const data: CustomerDoc = {
    uid: id,
    fullName: fullName.trim(),
    phoneNumber: phoneNumber.trim(),
    email: email?.trim() || undefined,
    city: city.trim(),
    area: area?.trim() || undefined,
    profileImage: profileImage?.trim() || undefined,
    role: 'customer',
    isBlocked: false,
    createdAt: now,
    updatedAt: now,
  };
  try {
    const ref = firestore().collection(COLLECTION).doc(id);
    const existing = await ref.get();
    if (existing.exists) {
      throw new Error('Customer profile already exists for this user.');
    }
    await ref.set(data);
    return id;
  } catch (e) {
    Logger.log(LOG_TAG, e);
    throw e;
  }
}

/**
 * Get customer profile by Firebase Auth UID (document id).
 */
export async function getCustomerByUserId(userId: string): Promise<Customer | null> {
  if (!userId?.trim()) return null;
  try {
    const doc = await firestore()
      .collection(COLLECTION)
      .doc(userId.trim())
      .get();
    if (!doc.exists) return null;
    return docToCustomer(doc.id, doc.data());
  } catch (e) {
    Logger.log(LOG_TAG, e);
    return null;
  }
}

export interface UpdateCustomerProfileInput {
  fullName?: string;
  phoneNumber?: string;
  email?: string;
  city?: string;
  area?: string;
  profileImage?: string;
  isBlocked?: boolean;
}

/**
 * Update customer profile. Only provided fields are updated.
 */
export async function updateCustomerProfile(
  userId: string,
  input: UpdateCustomerProfileInput,
): Promise<void> {
  if (!userId?.trim()) throw new Error('User id is required.');
  const updates: Partial<CustomerDoc> = {
    updatedAt: new Date().toISOString(),
  };
  if (input.fullName !== undefined) updates.fullName = input.fullName.trim();
  if (input.phoneNumber !== undefined) updates.phoneNumber = input.phoneNumber.trim();
  if (input.email !== undefined) updates.email = input.email?.trim() || undefined;
  if (input.city !== undefined) updates.city = input.city?.trim() || undefined;
  if (input.area !== undefined) updates.area = input.area?.trim() || undefined;
  if (input.profileImage !== undefined) updates.profileImage = input.profileImage?.trim() || undefined;
  if (input.isBlocked !== undefined) updates.isBlocked = input.isBlocked;
  if (Object.keys(updates).length <= 1) return;
  try {
    await firestore()
      .collection(COLLECTION)
      .doc(userId.trim())
      .update(updates);
  } catch (e) {
    Logger.log(LOG_TAG, e);
    throw e;
  }
}
