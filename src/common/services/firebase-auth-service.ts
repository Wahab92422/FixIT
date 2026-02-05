import auth, {
  createUserWithEmailAndPassword as firebaseCreateUser,
  EmailAuthProvider,
  sendPasswordResetEmail as firebaseSendPasswordReset,
  signInWithEmailAndPassword as firebaseSignIn,
  signOut as firebaseSignOut,
  getAuth,
  onAuthStateChanged,
  type FirebaseAuthTypes,
} from '@react-native-firebase/auth';
import Logger from './log-service';

const AUTH_MODULE = 'firebase-auth-service';

/** Firebase Auth error with code (e.g. auth/email-already-in-use) */
export interface FirebaseAuthError {
  code: string;
  message: string;
  userInfo?: Record<string, unknown>;
}

/** User credential returned on sign-in/sign-up */
export interface UserCredential {
  user: FirebaseAuthTypes.User;
}

/** Typed wrapper for createUserWithEmailAndPassword (modular v9+). */
export async function createUserWithEmailAndPassword(
  email: string,
  password: string,
): Promise<string> {
  const auth = getAuth();
  const userCredential = await firebaseCreateUser(auth, email, password);
  return userCredential.user?.uid ?? '';
}

/** Typed wrapper for signInWithEmailAndPassword (modular v9+). */
export async function signInWithEmailAndPassword(
  email: string,
  password: string,
): Promise<UserCredential> {
  const auth = getAuth();
  const userCredential = await firebaseSignIn(auth, email, password);
  return { user: userCredential.user };
}

/** Sign out the current user. */
export async function signOut(): Promise<void> {
  const auth = getAuth();
  await firebaseSignOut(auth);
}

/** Send password reset email to the given address. */
export async function sendPasswordResetEmail(email: string): Promise<void> {
  const auth = getAuth();
  await firebaseSendPasswordReset(auth, email);
}

/** Get the currently signed-in user, or null. */
export function getCurrentUser(): FirebaseAuthTypes.User | null {
  const a = getAuth();
  return a.currentUser;
}

/**
 * Reauthenticate the current user with email and password (e.g. before changing password).
 */
export async function reauthenticateWithEmailAndPassword(
  email: string,
  password: string,
): Promise<void> {
  const user = auth().currentUser;
  if (!user) throw new Error('No user signed in');
  const credential = EmailAuthProvider.credential(email, password);
  await user.reauthenticateWithCredential(credential);
}

/**
 * Update the current user's password. Requires recent authentication (e.g. call reauthenticateWithEmailAndPassword first).
 */
export async function updatePassword(newPassword: string): Promise<void> {
  const user = auth().currentUser;
  if (!user) throw new Error('No user signed in');
  await user.updatePassword(newPassword);
}

/**
 * Subscribe to auth state changes. Returns an unsubscribe function.
 * Strict-mode safe: callback may receive null when signed out.
 */
export function subscribeToAuthStateChanged(
  callback: (user: FirebaseAuthTypes.User | null) => void,
): () => void {
  const auth = getAuth();
  return onAuthStateChanged(auth, (user: FirebaseAuthTypes.User | null) => {
    try {
      callback(user);
    } catch (e) {
      Logger.log(AUTH_MODULE, e);
    }
  });
}

/**
 * Singleton helper for app-wide Firebase Auth access.
 * Use subscribeToAuthStateChanged (not onAuthStateChanged) to avoid collision with Firebase's export.
 */
export const FirebaseAuthService = {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  getCurrentUser,
  subscribeToAuthStateChanged,
  reauthenticateWithEmailAndPassword,
  updatePassword,
};

export default FirebaseAuthService;
