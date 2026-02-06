import { combineReducers, configureStore } from '@reduxjs/toolkit';
import {
  FLUSH,
  PAUSE,
  PERSIST,
  persistReducer,
  persistStore,
  PURGE,
  REGISTER,
  REHYDRATE,
} from 'redux-persist';

import PrefManager from '../services/session-service';
import {
  authReducer,
  bookingRequestReducer,
  bookingsReducer,
  netInfoReducer,
  permissionReducer,
  providerDashboardReducer,
  providerDetailsReducer,
  providerSelectionReducer,
  servicesReducer,
  themeReducer,
  toastReducer,
} from './slice';

const rootReducer = combineReducers({
  toast: toastReducer,
  netInfo: netInfoReducer,
  permission: permissionReducer,
  auth: authReducer,
  theme: themeReducer,
  services: servicesReducer,
  bookings: bookingsReducer,
  bookingRequest: bookingRequestReducer,
  providerDetails: providerDetailsReducer,
  providerSelection: providerSelectionReducer,
  providerDashboard: providerDashboardReducer,
});

const encryptStorage = {
  getItem: PrefManager.getString,
  setItem: PrefManager.storeString,
  removeItem: PrefManager.clearKey,
};

const persistConfig = {
  key: 'root',
  storage: encryptStorage,
  blacklist: [
    'toast',
    'netInfo',
    'permission',
    'bookingRequest',
    'providerDetails',
    'providerSelection',
    'providerDashboard',
  ],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  devTools: process.env.NODE_ENV !== 'production',

  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
      immutableCheck: false,
    }),
});

export const persistor = persistStore(store);

// Optionally ensure any pending state gets flushed to storage
persistor.flush();

// Types for usage in app
export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;

// Optional convenience exports
export const storeDispatch = store.dispatch;
export const storeState = store.getState;
export default { store, persistor };
