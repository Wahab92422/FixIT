import firestore from '@react-native-firebase/firestore';
import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { FirestoreCollection } from '../../../constants/enums';
import type { Provider } from '../../../data/models/domain';
import type { ProviderSelectionState } from '../../states';
import type { RootState } from '../../store';

const PAGE_SIZE = 15;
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

export interface FetchProviderSelectionPagePayload {
  serviceId: string;
  serviceName: string;
  append?: boolean;
}

export const fetchProviderSelectionPage = createAsyncThunk<
  { list: Provider[]; hasMore: boolean; lastRating: number | null },
  FetchProviderSelectionPagePayload,
  { state: RootState; rejectValue: string }
>('providerSelection/fetchPage', async ({ serviceId, append }, { getState, rejectWithValue }) => {
  const sid = serviceId?.trim() ?? '';
  if (!sid) return rejectWithValue('Service is required.');
  const state = getState().providerSelection;
  const lastRating = state?.lastRating ?? null;

  try {
    let query = firestore()
      .collection(COLLECTION)
      .where('services', 'array-contains', sid)
      .orderBy('rating', 'desc')
      .limit(PAGE_SIZE);
    console.log('hit...', lastRating);
    if (append && lastRating !== null) {
      query = query.startAfter(lastRating);
    }

    const snap = await query.get();
    console.log(snap, '...snap....');
    const list: Provider[] = [];
    snap.forEach(doc => {
      const p = docToProvider(doc.id, doc.data());
      if (p) list.push(p);
    });
    const last = list.length > 0 ? list[list.length - 1] : null;
    return {
      list,
      hasMore: list.length === PAGE_SIZE,
      lastRating: last?.rating ?? null,
    };
  } catch (e) {
    console.log(e instanceof Error ? e.message : 'Failed to fetch providers');
    return rejectWithValue(e instanceof Error ? e.message : 'Failed to fetch providers');
  }
});

const initialState: ProviderSelectionState = {
  list: [],
  loading: false,
  loadingMore: false,
  hasMore: true,
  serviceId: null,
  serviceName: null,
  lastRating: null,
};

const slice = createSlice({
  name: 'providerSelection',
  initialState,
  reducers: {
    setProviderSelectionService: (
      state,
      action: PayloadAction<{ serviceId: string; serviceName: string }>,
    ) => {
      state.serviceId = action.payload.serviceId;
      state.serviceName = action.payload.serviceName;
      state.list = [];
      state.loading = true;
      state.hasMore = true;
      state.lastRating = null;
    },
    resetProviderSelection: () => initialState,
  },
  extraReducers: builder => {
    builder
      .addCase(fetchProviderSelectionPage.pending, (state, action) => {
        const append = action.meta.arg.append;
        if (append) {
          state.loadingMore = true;
        } else {
          state.loading = true;
        }
      })
      .addCase(fetchProviderSelectionPage.fulfilled, (state, action) => {
        const { list, hasMore, lastRating } = action.payload;
        const append = action.meta.arg.append;
        if (append) {
          state.list = [...state.list, ...list];
          state.loadingMore = false;
        } else {
          state.list = list;
          state.loading = false;
        }
        state.hasMore = hasMore;
        state.lastRating = lastRating;
      })
      .addCase(fetchProviderSelectionPage.rejected, (state, action) => {
        state.loading = false;
        state.loadingMore = false;
      });
  },
});

export const { setProviderSelectionService, resetProviderSelection } = slice.actions;
export default slice.reducer;
