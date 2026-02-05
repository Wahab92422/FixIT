# FixIT – Firebase setup

## Audit summary

- **Existing Firebase in repo:** None. HLS and FixIT previously used backend API auth only; no Firebase or web SDK was present.
- **FixIT:** Firebase Auth is added via **@react-native-firebase** (native modules), not the Firebase JS SDK.

## Version compatibility

| Dependency                | Version   | Notes |
|--------------------------|-----------|--------|
| React Native             | 0.81.x    | React Native CLI |
| @react-native-firebase/app   | ^21.6.2   | Core; must be installed first |
| @react-native-firebase/auth | ^21.6.2   | Same major/minor as app |

@react-native-firebase v21 is compatible with React Native 0.70+. For RN 0.81, v21 or v22 can be used; v21 is set for stability.

## What was added

1. **Dependencies** (`package.json`)
   - `@react-native-firebase/app`
   - `@react-native-firebase/auth`

2. **Single Firebase auth service** (`src/services/firebase-auth-service.ts`)
   - Uses the **modular API** (v9+ style): `getAuth()` plus standalone functions, e.g. `createUserWithEmailAndPassword(getAuth(), email, password)`.
   - No web SDK or namespaced `firebase.auth()` usage; all calls go through `@react-native-firebase/auth`.
   - **Exports (typed, strict-mode safe):**
     - `createUserWithEmailAndPassword(email, password)`
     - `signInWithEmailAndPassword(email, password)`
     - `signOut()`
     - `sendPasswordResetEmail(email)`
     - `getCurrentUser()`
     - `subscribeToAuthStateChanged(callback)` → returns unsubscribe
   - Types: `FirebaseAuthTypes` from the package; `UserCredential` and `FirebaseAuthError` interfaces for app use.

3. **Services index** (`src/services/index.ts`)
   - Barrel updated so `@services` resolves correctly.
   - Exports: `ApiService`, `HelperService`, `PrefManager`, `SessionService`, `LocalDbService`, `generateHealthRoutine`, `Logger`, and **FirebaseAuthService** (plus types `UserCredential`, `FirebaseAuthError`).

## TypeScript strict mode

- `firebase-auth-service.ts` is written for `strict: true`: no implicit `any`, proper null handling for `user | null`, and typed errors.
- All public functions and the service object are typed; `FirebaseAuthTypes.User` comes from the package.

## Usage example

```ts
import {
  FirebaseAuthService,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  subscribeToAuthStateChanged,
} from '@services';

// One-off sign up
const { user } = await createUserWithEmailAndPassword(email, password);

// Or via the service object
await FirebaseAuthService.signInWithEmailAndPassword(email, password);
await FirebaseAuthService.signOut();

// Auth state listener (e.g. in App or auth flow)
const unsubscribe = subscribeToAuthStateChanged((user) => {
  if (user) {
    // signed in: user.email, user.uid, user.getIdToken(), etc.
  } else {
    // signed out
  }
});
// later: unsubscribe();
```

## Native setup (required)

1. **Android:** Add `google-services.json` and apply the Google services plugin (see [React Native Firebase – Android](https://rnfirebase.io)).
2. **iOS:** Add `GoogleService-Info.plist`, then:
   ```bash
   cd ios && pod install && cd ..
   ```

## Consolidation

- There were **no** existing Firebase or `firebase/auth` files in the project.
- A single auth service file was added; no duplication or multiple Firebase entrypoints.

## Resolving auth import errors

- If you see errors like “createUserWithEmailAndPassword is not a function” or “getAuth is not defined”, ensure:
  1. You import from `@services` or from `./services/firebase-auth-service`, **not** from `firebase` or `firebase/auth` (web SDK).
  2. You have run `npm install` and `cd ios && pod install`.
  3. Firebase is enabled in the Firebase Console (Email/Password provider for email/password APIs).

---

## Firestore security rules

Rules file: **`firestore.rules`** (project root). Deploy with: `firebase deploy --only firestore:rules` (from the Firebase app directory that points to this project).

### Logic summary

| Collection   | Read              | Create     | Update / Delete                    |
|-------------|-------------------|------------|------------------------------------|
| **config**  | Any signed-in user | Admin only | Admin only                         |
| **providers** | Any signed-in user | Signed-in  | Owner (`resource.data.uid == request.auth.uid`) or admin |
| **bookings**  | Any signed-in user | Signed-in  | Provider for that booking or admin; delete admin only |

- **Users can read providers** – Any authenticated user can read the `providers` collection (listing and detail).
- **Users can create bookings** – Any authenticated user can create documents in `bookings`.
- **Providers can update their own bookings** – Update allowed if the signed-in user is the provider for that booking: the rule loads the provider document by `resource.data.providerId` and checks `provider.uid == request.auth.uid`. Provider documents must have a field **`uid`** (Firebase Auth UID) for this to work.
- **Admin-only** – Config write and booking delete require `request.auth.token.role == 'admin'` (set via Firebase Auth custom claims).
- **Prevent data scraping** – All reads require `request.auth != null`, so unauthenticated clients cannot read any data.

### App requirements for rules to work

1. **Provider documents** must include **`uid`** (string, Firebase Auth UID of the provider). When creating or linking a provider, set `uid: firebaseAuthCurrentUser.uid` so provider-update and "provider can update booking" checks succeed.
2. **Admin** – Set custom claims in your backend or Admin SDK: `admin.auth().setCustomUserClaims(uid, { role: 'admin' })` so config writes and booking deletes are allowed.
