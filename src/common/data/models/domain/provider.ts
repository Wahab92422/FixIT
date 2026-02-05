/**
 * FixIT provider – single domain model for provider profile (Firestore).
 */

/**
 * Provider: one document per provider in Firestore. id = document ID, uid = Firebase Auth UID.
 */
export interface Provider {
  id: string;
  uid: string;
  fullName: string;
  phoneNumber: string;
  email: string;

  city: string;
  area?: string;

  /** Service names or IDs (e.g. ['Electrician', 'Plumber']). */
  services: string[];
  experienceYears: number;

  profileImage?: string;
  cnicNumber?: string;

  rating: number;
  totalReviews: number;

  isVerified: boolean;
  isFeatured: boolean;
  availability: boolean;

  location?: {
    latitude: number;
    longitude: number;
  };

  role: 'provider';

  createdAt: string;
  updatedAt?: string;

  /** True when provider has completed the post-signup onboarding (profile completion). */
  onboardingComplete?: boolean;
}
