import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { ProviderDashboardState } from '../../states';

const initialState: ProviderDashboardState = {
  availability: true,
  availabilityLoading: false,
  availabilityFetched: false,
};

const slice = createSlice({
  name: 'providerDashboard',
  initialState,
  reducers: {
    setProviderAvailability: (state, action: PayloadAction<boolean>) => {
      state.availability = action.payload;
    },
    setProviderAvailabilityLoading: (state, action: PayloadAction<boolean>) => {
      state.availabilityLoading = action.payload;
    },
    setProviderAvailabilityFetched: (state, action: PayloadAction<boolean>) => {
      state.availabilityFetched = action.payload;
    },
  },
});

export const {
  setProviderAvailability,
  setProviderAvailabilityLoading,
  setProviderAvailabilityFetched,
} = slice.actions;
export default slice.reducer;
