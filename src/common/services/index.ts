/**
 * Services barrel. Export all app services for use via @services.
 */

export {showInterstitialAfterBooking} from './admob-interstitial-service';
export {
  fetchAppConfig,
  getAppConfig,
  hydrateAppConfigFromCache,
} from './app-config-firestore-service';
export {ApiService} from './api-service';
export {
  FirebaseAuthService,
  subscribeToAuthStateChanged,
} from './firebase-auth-service';
export type {
  FirebaseAuthError,
  UserCredential,
} from './firebase-auth-service';
export {HelperService} from './helper-service';
export {
  createBooking,
  getBookingsByProviderId,
  updateBookingStatus,
} from './booking-firestore-service';
export type {CreateBookingInput} from './booking-firestore-service';
export {
  getProviderByUserId,
  getProvidersByServiceAndCity,
  setProviderAvailability,
} from './provider-firestore-service';
export {default as Logger} from './log-service';
export {default as SessionService} from './session-service';
/** Alias for SessionService (preferences/session storage). */
export {default as PrefManager} from './session-service';
