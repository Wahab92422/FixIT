/**
 * FixIT customer – single domain model for customer profile (Firestore).
 */

/**
 * Customer: one document per user in Firestore. id = document ID (same as uid).
 */
export interface Customer {
  id: string;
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
