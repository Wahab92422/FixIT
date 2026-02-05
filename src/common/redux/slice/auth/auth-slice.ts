import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { User } from '../../../data/models/domain';
import { AuthState } from '../../states';

const initialState: AuthState = {
  currentUser: undefined,
  onboardingComplete: true,
  loginLoading: false,
  signupLoading: false,
  forgotPasswordLoading: false,
  resetPasswordLoading: false,
  changePasswordLoading: false,
  updateProfileLoading: false,
  logoutLoading: false,
};

const authSlice = createSlice({
  name: 'authSlice',
  initialState: initialState,
  reducers: {
    setCurrentUser: (state, action: PayloadAction<User | undefined>) => {
      state.currentUser = action.payload;
    },
    setOnboardingComplete: (state, action: PayloadAction<boolean>) => {
      state.onboardingComplete = action.payload;
    },
    updateCurrentUser: (state, action: PayloadAction<{ fullName: string }>) => {
      const { fullName } = action.payload;
      if (state.currentUser) {
        state.currentUser = { ...state.currentUser, name: fullName };
      }
    },
    setLoginLoading: (state, action: PayloadAction<boolean>) => {
      state.loginLoading = action.payload;
    },
    setSignupLoading: (state, action: PayloadAction<boolean>) => {
      state.signupLoading = action.payload;
    },
    setForgotPasswordLoading: (state, action: PayloadAction<boolean>) => {
      state.forgotPasswordLoading = action.payload;
    },
    setChangePasswordLoading: (state, action: PayloadAction<boolean>) => {
      state.changePasswordLoading = action.payload;
    },
    setUpdateProfileLoading: (state, action: PayloadAction<boolean>) => {
      state.updateProfileLoading = action.payload;
    },
    setResetPasswordLoading: (state, action: PayloadAction<boolean>) => {
      state.resetPasswordLoading = action.payload;
    },
    setLogoutLoading: (state, action: PayloadAction<boolean>) => {
      state.logoutLoading = action.payload;
    },
    clearAllAuthStates: state => {
      state.currentUser = initialState.currentUser;
      state.onboardingComplete = initialState.onboardingComplete;
      state.loginLoading = initialState.loginLoading;
      state.signupLoading = initialState.signupLoading;
      state.forgotPasswordLoading = initialState.forgotPasswordLoading;
      state.logoutLoading = initialState.logoutLoading;
      state.changePasswordLoading = initialState.changePasswordLoading;
      state.updateProfileLoading = initialState.updateProfileLoading;
      state.resetPasswordLoading = initialState.resetPasswordLoading;
    },
  },
});

const authReducer = authSlice.reducer;
export const {
  setCurrentUser,
  setOnboardingComplete,
  updateCurrentUser,
  setLoginLoading,
  setSignupLoading,
  setResetPasswordLoading,
  setForgotPasswordLoading,
  setLogoutLoading,
  setChangePasswordLoading,
  setUpdateProfileLoading,
  clearAllAuthStates,
} = authSlice.actions;
export default authReducer;
