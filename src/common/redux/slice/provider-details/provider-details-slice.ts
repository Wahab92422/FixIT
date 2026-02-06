import firestore from '@react-native-firebase/firestore';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { FirestoreCollection } from '../../../constants/enums';
import type { Provider } from '../../../data/models/domain';
import type { ProviderDetailsState } from '../../states';

const COLLECTION = FirestoreCollection.Providers;

function docToProvider(id: string, data: Record<string, unknown> | undefined): Provider | null {
  if (!data || typeof data.fullName !== 'string') return null;
  const d = data as Record<string, unknown>;
  return {
    id,
    uid: (d.uid as string) ?? '',
    fullName: (d.fullName as string) ?? '',
    phoneNumber: (d.phoneNumber as string) ?? '',
    email: (d.email as string) ?? '',
    city: (d.city as string) ?? '',
    area: d.area as string | undefined,
    services: Array.isArray(d.services) ? (d.services as string[]) : [],
    experienceYears: typeof d.experienceYears === 'number' ? d.experienceYears : 0,
    profileImage: d.profileImage as string | undefined,
    cnicNumber: d.cnicNumber as string | undefined,
    rating: typeof d.rating === 'number' ? d.rating : 0,
    totalReviews: typeof d.totalReviews === 'number' ? d.totalReviews : 0,
    isVerified: Boolean(d.isVerified),
    isFeatured: Boolean(d.isFeatured),
    availability: Boolean(d.availability),
    location: d.location as { latitude: number; longitude: number } | undefined,
    role: 'provider',
    createdAt: (d.createdAt as string) ?? '',
    updatedAt: d.updatedAt as string | undefined,
    onboardingComplete: Boolean(d.onboardingComplete),
  };
}

export const fetchProviderDetails = createAsyncThunk<
  Provider | null,
  string,
  { rejectValue: string }
>('providerDetails/fetch', async (providerId, { rejectWithValue }) => {
  if (!providerId?.trim()) return null;
  try {
    const doc = await firestore().collection(COLLECTION).doc(providerId.trim()).get();
    if (!doc.exists) return null;
    return docToProvider(doc.id, doc.data());
  } catch (e) {
    return rejectWithValue(e instanceof Error ? e.message : 'Failed to fetch provider');
  }
});

const initialState: ProviderDetailsState = {
  selectedProvider: null,
  loading: false,
};

// Store unsubscribe function for cleanup
let providerDetailsUnsubscribe: (() => void) | null = null;

/** Start real-time listener for provider details */
export const startProviderDetailsListener = createAsyncThunk<
  void,
  string,
  { dispatch: any; rejectValue: string }
>('providerDetails/startListener', async (providerId, { dispatch, rejectWithValue }) => {
  if (!providerId?.trim()) return;

  // Cleanup existing listener
  if (providerDetailsUnsubscribe) {
    providerDetailsUnsubscribe();
  }

  try {
    providerDetailsUnsubscribe = firestore()
      .collection(COLLECTION)
      .doc(providerId.trim())
      .onSnapshot(
        doc => {
          if (doc.exists) {
            const provider = docToProvider(doc.id, doc.data());
            dispatch(slice.actions.setProvider(provider));
          } else {
            dispatch(slice.actions.setProvider(null));
          }
        },
        error => {
          const msg = error instanceof Error ? error.message : 'Failed to sync provider';
          dispatch(slice.actions.setLoading(false));
          return rejectWithValue(msg);
        },
      );
  } catch (e) {
    return rejectWithValue(e instanceof Error ? e.message : 'Failed to start listener');
  }
});

/** Stop provider details listener */
export const stopProviderDetailsListener = createAsyncThunk<void, void>(
  'providerDetails/stopListener',
  async () => {
    if (providerDetailsUnsubscribe) {
      providerDetailsUnsubscribe();
      providerDetailsUnsubscribe = null;
    }
  },
);

const slice = createSlice({
  name: 'providerDetails',
  initialState,
  reducers: {
    clearProviderDetails: () => initialState,
    setProvider: (state, action) => {
      state.selectedProvider = action.payload;
      state.loading = false;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(fetchProviderDetails.pending, state => {
        state.loading = true;
        state.selectedProvider = null;
      })
      .addCase(fetchProviderDetails.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedProvider = action.payload;
      })
      .addCase(fetchProviderDetails.rejected, state => {
        state.loading = false;
      });
  },
});

export const { clearProviderDetails, setProvider, setLoading } = slice.actions;
export default slice.reducer;
