/**
 * Services barrel. Export all app services for use via @services.
 */

export { showInterstitialAfterBooking } from './admob-interstitial-service';
export { ApiService } from './api-service';
export {
  fetchAppConfig,
  getAppConfig,
  hydrateAppConfigFromCache,
} from './app-config-firestore-service';
export {
  createBooking,
  getBookingsByProviderId,
  updateBookingStatus,
} from './booking-firestore-service';
export type { CreateBookingInput } from './booking-firestore-service';
export {
  createCustomerProfile,
  getCustomerByUserId,
  updateCustomerProfile,
} from './customer-firestore-service';
export type {
  CreateCustomerProfileInput,
  UpdateCustomerProfileInput,
} from './customer-firestore-service';
export {
  createUserWithEmailAndPassword,
  FirebaseAuthService,
  reauthenticateWithEmailAndPassword,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  subscribeToAuthStateChanged,
  updatePassword,
} from './firebase-auth-service';
export type { FirebaseAuthError, UserCredential } from './firebase-auth-service';
export { HelperService } from './helper-service';
export { default as Logger } from './log-service';
export {
  createProviderProfile,
  getProviderByUserId,
  getProvidersByServiceAndCity,
  setProviderAvailability,
  updateProviderProfile,
} from './provider-firestore-service';
export type {
  CreateProviderProfileInput,
  UpdateProviderProfileInput,
} from './provider-firestore-service';
export {
  getActiveServices,
  getActiveServicesList,
  seedServicesOnStartup,
} from './service-firestore-service';
export { default as SessionService } from './session-service';
/** Alias for SessionService (preferences/session storage). */
export { default as PrefManager } from './session-service';
