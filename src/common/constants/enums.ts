/** Firestore collection names. */
export const FirestoreCollection = {
  Services: 'services',
  Bookings: 'bookings',
  Providers: 'providers',
} as const;

export enum ScreenEnum {
  GetStarted = 'GetStarted',
  Login = 'Login',
  RegisterCustomer = 'RegisterCustomer',
  RegisterProvider = 'RegisterProvider',
  ForgotPassword = 'ForgotPassword',
  ResetPassword = 'ResetPassword',
  MainNav = 'MainNav',
  BottomTabNav = 'BottomTabNav',
  Dashoard = 'Dashoard',
  Services = 'Services',
  Profile = 'Profile',
  EditProfile = 'EditProfile',
  ChangePassword = 'ChangePassword',
  ProviderOnboarding = 'ProviderOnboarding',
  ProviderSelection = 'ProviderSelection',
  ProviderDetails = 'ProviderDetails',
  BookingRequest = 'BookingRequest',
  AppointmentDetails = 'AppointmentDetails',
}
