/**
 * Monetization / app configuration (Firestore-backed, cached on device).
 * Used for commission, ads, and featured listing pricing.
 */

export interface AppConfig {
  commissionEnabled: boolean;
  commissionPercentage: number;
  adsEnabled: boolean;
  featuredListingPrice: number;
}

export const DEFAULT_APP_CONFIG: AppConfig = {
  commissionEnabled: false,
  commissionPercentage: 0,
  adsEnabled: false,
  featuredListingPrice: 0,
};
