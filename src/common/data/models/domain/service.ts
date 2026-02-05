/**
 * Service type (e.g. Electrician, Plumber). Stored in Firestore; id = document ID.
 */
export interface Service {
  id: string;
  name: string;
  description?: string;

  iconUrl?: string;
  displayOrder: number;

  isActive: boolean;

  basePrice?: number;
  priceUnit?: 'fixed' | 'hourly';

  createdAt: string;
  updatedAt?: string;
}
