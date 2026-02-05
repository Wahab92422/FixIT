import { User } from '../data/models/domain';

export type BaseState<T> = {
  loading: boolean;
  data?: T;
};
export type RejectState = {
  rejectValue: {
    status: number;
    message: string;
    networkError: boolean;
  };
};
export interface DropDownType {
  label: string;
  value: string;
}
export type AuthState = {
  currentUser?: User;
  /** For provider: true when they have completed the onboarding (profile completion) screen. */
  onboardingComplete: boolean;
  loginLoading: boolean;
  signupLoading: boolean;
  forgotPasswordLoading: boolean;
  resetPasswordLoading: boolean;
  changePasswordLoading: boolean;
  updateProfileLoading: boolean;
  logoutLoading: boolean;
};

export type ToastState = {
  message?: string;
};

export type PermissionState = {
  isCameraEnabled: boolean;
  showPermissionModal: boolean;
};

export type NetInfoState = {
  isConnected: boolean;
};

export type ThemeState = {
  mode: 'light' | 'dark';
};
