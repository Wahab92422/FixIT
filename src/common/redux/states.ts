import type { Booking, Provider, Service, User } from '../data/models/domain';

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

export interface ServicesState {
  services: Service[];
  loading: boolean;
  providerCountsByServiceId: Record<string, number>;
  providerCountsLoading: boolean;
  serviceOptions: Array<{ label: string; value: string }>;
  serviceOptionsLoading: boolean;
}

export interface BookingRequestState {
  notes: string;
  address: string;
  submitting: boolean;
}

export interface ProviderDetailsState {
  selectedProvider: Provider | null;
  loading: boolean;
}

export interface ProviderSelectionState {
  list: Provider[];
  loading: boolean;
  loadingMore: boolean;
  hasMore: boolean;
  serviceId: string | null;
  serviceName: string | null;
  lastRating: number | null;
}

export interface ProviderDashboardState {
  availability: boolean;
  availabilityLoading: boolean;
  availabilityFetched: boolean;
}

export interface BookingState {
  customerRecentBookings: Booking[];
  providerBookings: Booking[];
  loading: boolean;
  loadingAction: 'customer' | 'provider' | 'status' | null;
}
