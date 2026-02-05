/**
 * Firebase configuration and initialization.
 *
 * With @react-native-firebase, the native SDK reads config from:
 * - Android: google-services.json
 * - iOS: GoogleService-Info.plist
 *
 * This module ensures the default Firebase app is initialized and provides
 * a single entry point for Firebase app access.
 */
import firebase from '@react-native-firebase/app';

/** Firebase app instance type (default app from firebase.app()). */
export type FirebaseApp = ReturnType<typeof firebase.app>;

/** Firebase app config shape (for reference; actual config is in native files). */
export interface FirebaseConfig {
  apiKey: string;
  authDomain: string;
  projectId: string;
  storageBucket: string;
  messagingSenderId: string;
  appId: string;
}

let defaultApp: FirebaseApp | null = null;

/**
 * Initialize Firebase and return the default app.
 * Safe to call multiple times; returns the same app instance.
 */
export function initializeFirebase(): FirebaseApp {
  if (defaultApp) {
    return defaultApp;
  }
  defaultApp = firebase.app();
  return defaultApp;
}

/**
 * Get the default Firebase app. Call initializeFirebase() first (e.g. at app entry).
 */
export function getFirebaseApp(): FirebaseApp {
  if (!defaultApp) {
    return initializeFirebase();
  }
  return defaultApp;
}

export { firebase };
