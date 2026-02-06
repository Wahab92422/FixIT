/**
 * Bookings Redux slice. Firestore read/write in thunks (no separate service layer).
 */
import firestore from '@react-native-firebase/firestore';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { FirestoreCollection } from '../../../constants/enums';
import type { Booking, BookingStatus } from '../../../data/models/domain';
import { isBookingStatus } from '../../../data/models/domain';
import type { AuthState, BookingState } from '../../states';
import { setToastMessage } from '../common/toast-message-slice';

const BOOKINGS_COLLECTION = FirestoreCollection.Bookings;
const PROVIDERS_COLLECTION = FirestoreCollection.Providers;

function docToBooking(id: string, data: Record<string, unknown> | undefined): Booking | null {
  if (!data || typeof data.providerId !== 'string' || typeof data.userId !== 'string') return null;
  const d = data as Record<string, unknown>;
  const status = d.status as string;
  if (!isBookingStatus(status)) return null;
  return {
    id,
    userId: d.userId as string,
    providerId: d.providerId as string,
    serviceId: (d.serviceId as string) || undefined,
    status,
    startAt: (d.startAt as string) || '',
    endAt: (d.endAt as string) || '',
    notes: (d.notes as string) || undefined,
    address: (d.address as string) || undefined,
    createdAt: (d.createdAt as string) || undefined,
    updatedAt: (d.updatedAt as string) || undefined,
  };
}

const initialState: BookingState = {
  customerRecentBookings: [],
  providerBookings: [],
  loading: false,
  loadingAction: null,
};

// Store unsubscribe functions for cleanup
let customerBookingsUnsubscribe: (() => void) | null = null;
let providerBookingsUnsubscribe: (() => void) | null = null;

/** Fetch last 5 bookings for the logged-in customer. */
export const fetchCustomerRecentBookings = createAsyncThunk<
  Booking[],
  void,
  { state: { auth: AuthState }; rejectValue: string }
>('bookings/fetchCustomerRecentBookings', async (_, { getState, rejectWithValue, dispatch }) => {
  const userId = getState().auth?.currentUser?.id;
  if (!userId?.trim()) return [];
  try {
    const snapshot = await firestore()
      .collection(BOOKINGS_COLLECTION)
      .where('userId', '==', userId.trim())
      .orderBy('createdAt', 'desc')
      .limit(5)
      .get();
    const list: Booking[] = [];
    snapshot.forEach(doc => {
      const b = docToBooking(doc.id, doc.data());
      if (b) list.push(b);
    });
    return list;
  } catch (e) {
    const msg = e instanceof Error ? e.message : 'Failed to fetch bookings';
    console.log(msg, '...msg...');
    dispatch(setToastMessage(msg));
    return rejectWithValue(msg);
  }
});

/** Fetch all bookings for the logged-in provider. */
export const fetchProviderBookings = createAsyncThunk<
  Booking[],
  void,
  { state: { auth: AuthState }; rejectValue: string }
>('bookings/fetchProviderBookings', async (_, { getState, rejectWithValue, dispatch }) => {
  const providerId = getState().auth?.currentUser?.id;
  if (!providerId?.trim()) return [];
  try {
    const snapshot = await firestore()
      .collection(BOOKINGS_COLLECTION)
      .where('providerId', '==', providerId.trim())
      .get();
    const list: Booking[] = [];
    snapshot.forEach(doc => {
      const b = docToBooking(doc.id, doc.data());
      if (b) list.push(b);
    });
    list.sort((a, b) => (b.createdAt ?? '').localeCompare(a.createdAt ?? ''));
    return list;
  } catch (e) {
    const msg = e instanceof Error ? e.message : 'Failed to fetch bookings';
    console.log(msg, '...msg...');
    dispatch(setToastMessage(msg));
    return rejectWithValue(msg);
  }
});

const ALLOWED_TRANSITIONS: Record<BookingStatus, BookingStatus[]> = {
  pending: ['confirmed', 'cancelled'],
  confirmed: ['in_progress', 'completed', 'cancelled'],
  in_progress: ['completed'],
  completed: [],
  cancelled: [],
};

/** Update booking status (accept / reject / complete). */
export const updateBookingStatus = createAsyncThunk<
  { bookingId: string; newStatus: BookingStatus },
  { bookingId: string; newStatus: BookingStatus },
  { rejectValue: string }
>(
  'bookings/updateBookingStatus',
  async ({ bookingId, newStatus }, { rejectWithValue, dispatch }) => {
    if (!bookingId?.trim()) {
      return rejectWithValue('Booking id is required.');
    }
    const docRef = firestore().collection(BOOKINGS_COLLECTION).doc(bookingId.trim());
    try {
      const doc = await docRef.get();
      if (!doc.exists) return rejectWithValue('Booking not found.');
      const current = (doc.data()?.status as BookingStatus) ?? 'pending';
      const allowed = ALLOWED_TRANSITIONS[current];
      if (!allowed?.includes(newStatus)) {
        const msg = `Cannot change status from ${current} to ${newStatus}.`;
        dispatch(setToastMessage(msg));
        return rejectWithValue(msg);
      }
      const now = new Date().toISOString();
      await docRef.update({ status: newStatus, updatedAt: now });
      return { bookingId: bookingId.trim(), newStatus };
    } catch (e) {
      const msg = e instanceof Error ? e.message : 'Failed to update booking';
      console.log(msg, '...msg...');
      dispatch(setToastMessage(msg));
      return rejectWithValue(msg);
    }
  },
);

/** Start real-time listener for customer bookings */
export const startCustomerBookingsListener = createAsyncThunk<
  void,
  void,
  { state: { auth: AuthState }; dispatch: any }
>('bookings/startCustomerListener', async (_, { getState, dispatch, rejectWithValue }) => {
  const userId = getState().auth?.currentUser?.id;
  if (!userId?.trim()) return;

  // Cleanup existing listener
  if (customerBookingsUnsubscribe) {
    customerBookingsUnsubscribe();
  }

  try {
    customerBookingsUnsubscribe = firestore()
      .collection(BOOKINGS_COLLECTION)
      .where('userId', '==', userId.trim())
      .orderBy('createdAt', 'desc')
      .limit(5)
      .onSnapshot(
        snapshot => {
          const list: Booking[] = [];
          snapshot.forEach(doc => {
            const b = docToBooking(doc.id, doc.data());
            if (b) list.push(b);
          });
          dispatch(bookingsSlice.actions.setCustomerBookings(list));
        },
        error => {
          const msg = error instanceof Error ? error.message : 'Failed to sync bookings';
          dispatch(setToastMessage(msg));
        },
      );
  } catch (e) {
    const msg = e instanceof Error ? e.message : 'Failed to start listener';
    dispatch(setToastMessage(msg));
    return rejectWithValue(msg);
  }
});

/** Start real-time listener for provider bookings */
export const startProviderBookingsListener = createAsyncThunk<
  void,
  void,
  { state: { auth: AuthState }; dispatch: any }
>('bookings/startProviderListener', async (_, { getState, dispatch, rejectWithValue }) => {
  const providerId = getState().auth?.currentUser?.id;
  if (!providerId?.trim()) return;

  // Cleanup existing listener
  if (providerBookingsUnsubscribe) {
    providerBookingsUnsubscribe();
  }

  try {
    providerBookingsUnsubscribe = firestore()
      .collection(BOOKINGS_COLLECTION)
      .where('providerId', '==', providerId.trim())
      .onSnapshot(
        snapshot => {
          const list: Booking[] = [];
          snapshot.forEach(doc => {
            const b = docToBooking(doc.id, doc.data());
            if (b) list.push(b);
          });
          list.sort((a, b) => (b.createdAt ?? '').localeCompare(a.createdAt ?? ''));
          dispatch(bookingsSlice.actions.setProviderBookings(list));
        },
        error => {
          const msg = error instanceof Error ? error.message : 'Failed to sync bookings';
          dispatch(setToastMessage(msg));
        },
      );
  } catch (e) {
    const msg = e instanceof Error ? e.message : 'Failed to start listener';
    dispatch(setToastMessage(msg));
    return rejectWithValue(msg);
  }
});

/** Stop all booking listeners */
export const stopBookingListeners = createAsyncThunk<void, void>(
  'bookings/stopListeners',
  async () => {
    if (customerBookingsUnsubscribe) {
      customerBookingsUnsubscribe();
      customerBookingsUnsubscribe = null;
    }
    if (providerBookingsUnsubscribe) {
      providerBookingsUnsubscribe();
      providerBookingsUnsubscribe = null;
    }
  },
);

const bookingsSlice = createSlice({
  name: 'bookings',
  initialState,
  reducers: {
    clearBookingStates: () => initialState,
    setCustomerBookings: (state, action) => {
      state.customerRecentBookings = action.payload;
      state.loading = false;
      state.loadingAction = null;
    },
    setProviderBookings: (state, action) => {
      state.providerBookings = action.payload;
      state.loading = false;
      state.loadingAction = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(fetchCustomerRecentBookings.pending, state => {
        state.loading = true;
        state.loadingAction = 'customer';
      })
      .addCase(fetchCustomerRecentBookings.fulfilled, (state, action) => {
        state.loading = false;
        state.loadingAction = null;
        state.customerRecentBookings = action.payload;
      })
      .addCase(fetchCustomerRecentBookings.rejected, state => {
        state.loading = false;
        state.loadingAction = null;
      })
      .addCase(fetchProviderBookings.pending, state => {
        state.loading = true;
        state.loadingAction = 'provider';
      })
      .addCase(fetchProviderBookings.fulfilled, (state, action) => {
        state.loading = false;
        state.loadingAction = null;
        state.providerBookings = action.payload;
      })
      .addCase(fetchProviderBookings.rejected, state => {
        state.loading = false;
        state.loadingAction = null;
      })
      .addCase(updateBookingStatus.pending, state => {
        state.loading = true;
        state.loadingAction = 'status';
      })
      .addCase(updateBookingStatus.fulfilled, (state, action) => {
        state.loading = false;
        state.loadingAction = null;
        const { bookingId, newStatus } = action.payload;
        const updateOne = (b: Booking) =>
          b.id === bookingId ? { ...b, status: newStatus, updatedAt: new Date().toISOString() } : b;
        state.customerRecentBookings = state.customerRecentBookings.map(updateOne);
        state.providerBookings = state.providerBookings.map(updateOne);
      })
      .addCase(updateBookingStatus.rejected, state => {
        state.loading = false;
        state.loadingAction = null;
      });
  },
});

export const { clearBookingStates, setCustomerBookings, setProviderBookings } = bookingsSlice.actions;
export default bookingsSlice.reducer;
