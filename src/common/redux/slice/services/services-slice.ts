import firestore from '@react-native-firebase/firestore';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { FirestoreCollection } from '../../../constants/enums';
import type { Service } from '../../../data/models/domain';
import type { ServicesState } from '../../states';
import type { RootState } from '../../store';
import { setToastMessage } from '../common/toast-message-slice';

const initialState: ServicesState = {
  services: [],
  loading: false,
  providerCountsByServiceId: {},
  providerCountsLoading: false,
  serviceOptions: [],
  serviceOptionsLoading: false,
};

// Store unsubscribe functions for cleanup
let servicesUnsubscribe: (() => void) | null = null;
let providerCountsUnsubscribes: Record<string, (() => void)> = {};

function docToService(id: string, data: Record<string, unknown> | undefined): Service | null {
  if (!data || typeof data.name !== 'string') return null;
  const d = data as Record<string, unknown>;
  return {
    id,
    name: (d.name as string) ?? '',
    description: d.description as string | undefined,
    iconUrl: d.iconUrl as string | undefined,
    displayOrder: typeof d.displayOrder === 'number' ? d.displayOrder : 0,
    isActive: Boolean(d.isActive),
    basePrice: d.basePrice as number | undefined,
    priceUnit: d.priceUnit as 'fixed' | 'hourly' | undefined,
    createdAt: typeof d.createdAt === 'string' ? d.createdAt : '',
    updatedAt: d.updatedAt as string | undefined,
  };
}

export const fetchServices = createAsyncThunk<Service[], void, { rejectValue: string }>(
  'services/fetchServices',
  async (_, { rejectWithValue, dispatch }) => {
    try {
      const snapshot = await firestore()
        .collection(FirestoreCollection.Services)
        .where('isActive', '==', true)
        .orderBy('displayOrder', 'asc')
        .get();

      const list: Service[] = [];
      snapshot.forEach(doc => {
        const s = docToService(doc.id, doc.data());
        if (s) list.push(s);
      });
      list.sort((a, b) => a.displayOrder - b.displayOrder || a.name.localeCompare(b.name));
      return list;
    } catch (e) {
      const msg = e instanceof Error ? e.message : 'Failed to fetch services';
      console.log(msg, '..msg..');
      dispatch(setToastMessage(msg));
      return rejectWithValue(e instanceof Error ? e.message : 'Failed to fetch services');
    }
  },
);

/** Fetch provider counts per service (for Services screen). Uses current services from state. */
export const fetchProviderCounts = createAsyncThunk<
  Record<string, number>,
  void,
  { state: RootState; rejectValue: string }
>('services/fetchProviderCounts', async (_, { getState, rejectWithValue }) => {
  const services = getState().services?.services ?? [];
  if (services.length === 0) return {};
  try {
    const coll = firestore().collection(FirestoreCollection.Providers);
    const counts: Record<string, number> = {};
    await Promise?.all(
      services?.map(async s => {
        const snap = await coll?.where('services', 'array-contains', s.id)?.get();
        counts[s.id] = snap.size;
      }),
    );
    return counts;
  } catch (e) {
    return rejectWithValue(e instanceof Error ? e.message : 'Failed to fetch counts');
  }
});

/** Fetch service options for dropdowns (e.g. provider registration). */
export const fetchServiceOptions = createAsyncThunk<
  Array<{ label: string; value: string }>,
  void,
  { rejectValue: string }
>('services/fetchServiceOptions', async (_, { rejectWithValue }) => {
  try {
    const snapshot = await firestore()
      .collection(FirestoreCollection.Services)
      .where('isActive', '==', true)
      .orderBy('displayOrder', 'asc')
      .get();
    const list: Service[] = [];
    snapshot.forEach(doc => {
      const s = docToService(doc.id, doc.data());
      if (s) list.push(s);
    });
    list.sort((a, b) => a.displayOrder - b.displayOrder || a.name.localeCompare(b.name));
    return list.map(s => ({ label: s.name, value: s.id }));
  } catch (e) {
    return rejectWithValue(e instanceof Error ? e.message : 'Failed to fetch options');
  }
});

/** Start real-time listener for services */
export const startServicesListener = createAsyncThunk<
  void,
  void,
  { dispatch: any }
>('services/startListener', async (_, { dispatch }) => {
  // Cleanup existing listener
  if (servicesUnsubscribe) {
    servicesUnsubscribe();
  }

  servicesUnsubscribe = firestore()
    .collection(FirestoreCollection.Services)
    .where('isActive', '==', true)
    .orderBy('displayOrder', 'asc')
    .onSnapshot(
      snapshot => {
        const list: Service[] = [];
        snapshot.forEach(doc => {
          const s = docToService(doc.id, doc.data());
          if (s) list.push(s);
        });
        list.sort((a, b) => a.displayOrder - b.displayOrder || a.name.localeCompare(b.name));
        dispatch(servicesSlice.actions.setServices(list));
        // Auto-update provider counts when services change
        if (list.length > 0) {
          const serviceIds = list.map(s => s.id);
          // Cleanup existing provider count listeners
          Object.values(providerCountsUnsubscribes).forEach(unsub => unsub());
          providerCountsUnsubscribes = {};

          const coll = firestore().collection(FirestoreCollection.Providers);
          const counts: Record<string, number> = {};

          serviceIds.forEach(serviceId => {
            providerCountsUnsubscribes[serviceId] = coll
              .where('services', 'array-contains', serviceId)
              .onSnapshot(
                snapshot => {
                  counts[serviceId] = snapshot.size;
                  dispatch(servicesSlice.actions.setProviderCounts({ ...counts }));
                },
                error => {
                  console.log('Provider counts listener error:', error);
                },
              );
          });
        }
      },
      error => {
        console.log('Services listener error:', error);
        dispatch(setToastMessage('Failed to sync services'));
      },
    );
});


/** Stop all services listeners */
export const stopServicesListeners = createAsyncThunk<void, void>(
  'services/stopListeners',
  async () => {
    if (servicesUnsubscribe) {
      servicesUnsubscribe();
      servicesUnsubscribe = null;
    }
    Object.values(providerCountsUnsubscribes).forEach(unsub => unsub());
    providerCountsUnsubscribes = {};
  },
);

const servicesSlice = createSlice({
  name: 'services',
  initialState,
  reducers: {
    clearAllServiceStates: (state, { payload }) => {
      state.services = [];
      state.loading = false;
      state.providerCountsByServiceId = {};
      state.providerCountsLoading = false;
      state.serviceOptions = [];
      state.serviceOptionsLoading = false;
    },
    setServices: (state, action) => {
      state.services = action.payload;
      state.loading = false;
    },
    setProviderCounts: (state, action) => {
      state.providerCountsByServiceId = { ...state.providerCountsByServiceId, ...action.payload };
      state.providerCountsLoading = false;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(fetchServices.pending, state => {
        state.loading = true;
      })
      .addCase(fetchServices.fulfilled, (state, action) => {
        state.loading = false;
        state.services = action.payload;
      })
      .addCase(fetchServices.rejected, state => {
        state.loading = false;
      })
      .addCase(fetchProviderCounts.pending, state => {
        state.providerCountsLoading = true;
      })
      .addCase(fetchProviderCounts.fulfilled, (state, action) => {
        state.providerCountsLoading = false;
        state.providerCountsByServiceId = action.payload;
      })
      .addCase(fetchProviderCounts.rejected, state => {
        state.providerCountsLoading = false;
      })
      .addCase(fetchServiceOptions.pending, state => {
        state.serviceOptionsLoading = true;
      })
      .addCase(fetchServiceOptions.fulfilled, (state, action) => {
        state.serviceOptionsLoading = false;
        state.serviceOptions = action.payload;
      })
      .addCase(fetchServiceOptions.rejected, state => {
        state.serviceOptionsLoading = false;
      });
  },
});

const servicesReducer = servicesSlice.reducer;
export const { clearAllServiceStates, setServices, setProviderCounts } = servicesSlice.actions;
export default servicesReducer;
