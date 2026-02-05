import { PermissionState } from '@redux/states';
import { createSlice } from '@reduxjs/toolkit';

//-------------------------------
const initialState: PermissionState = {
  isCameraEnabled: false,
  showPermissionModal: false,
};

//-----------------------------
const permissionSlice = createSlice({
  name: 'permissionSlice',
  initialState: initialState,
  reducers: {
    setIsCameraEnabled: (state, { payload }) => {
      state.isCameraEnabled = payload;
    },
    setShowPermissionModal: (state, { payload }) => {
      state.showPermissionModal = payload;
    },
  },
});

const permissionReducer = permissionSlice.reducer;
export const { setIsCameraEnabled, setShowPermissionModal } =
  permissionSlice.actions;
export default permissionReducer;
