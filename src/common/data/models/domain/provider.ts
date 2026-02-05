/**
 * FixIT provider domain types: services, verification, featured.
 */

/** Verification state for a provider. */
export type ProviderVerificationStatus =
  | 'pending'
  | 'verified'
  | 'rejected'
  | 'suspended';

/** A single service offered by a provider (e.g. plumbing, electrical). */
export interface ProviderService {
  id: string;
  name: string;
  /** Optional duration in minutes. */
  durationMinutes?: number;
  /** Optional price; currency is app-defined. */
  price?: number;
  description?: string;
}

/**
 * Provider: links to User (userId), exposes services, verification, and featured flag.
 */
export interface Provider {
  id: string;
  /** Reference to User (provider account). */
  userId: string;
  displayName: string;
  /** Optional; can be derived from User. */
  email?: string;
  phone?: string;
  avatarUrl?: string;
  /** Services offered by this provider. */
  services: ProviderService[];
  /** Verification lifecycle. */
  verificationStatus: ProviderVerificationStatus;
  /** Whether the provider is featured in listings. */
  isFeatured: boolean;
  /** Optional rating/score (e.g. 0–5). */
  rating?: number;
  /** City for location filter (Firestore). */
  city?: string;
  /** Service category ids for filtering (e.g. electrician, plumber). */
  serviceCategoryIds?: string[];
  /** Whether the provider is available for new bookings. */
  isAvailable?: boolean;
  createdAt?: string;
  updatedAt?: string;
}
