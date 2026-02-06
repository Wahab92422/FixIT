import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { BookingRequestState } from '../../states';

const initialState: BookingRequestState = {
  notes: '',
  address: '',
  submitting: false,
};

const slice = createSlice({
  name: 'bookingRequest',
  initialState,
  reducers: {
    setBookingRequestNotes: (state, action: PayloadAction<string>) => {
      state.notes = action.payload;
    },
    setBookingRequestAddress: (state, action: PayloadAction<string>) => {
      state.address = action.payload;
    },
    setBookingRequestSubmitting: (state, action: PayloadAction<boolean>) => {
      state.submitting = action.payload;
    },
    resetBookingRequest: () => initialState,
  },
});

export const {
  setBookingRequestNotes,
  setBookingRequestAddress,
  setBookingRequestSubmitting,
  resetBookingRequest,
} = slice.actions;
export default slice.reducer;
