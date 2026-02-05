import { ToastState } from '@redux/states';
import { createSlice } from '@reduxjs/toolkit';

//-------------------------------
const initialState: ToastState = {
  message: '',
};

//-----------------------------
const toastSlice = createSlice({
  name: 'toastSlice',
  initialState: initialState,
  reducers: {
    setToastMessage: (state, { payload }) => {
      if (state.message != payload) {
        state.message = payload;
      }
    },
  },
});

const toastReducer = toastSlice.reducer;
export const { setToastMessage } = toastSlice.actions;
export default toastReducer;
