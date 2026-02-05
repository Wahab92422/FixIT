// Auth common – shared get-started, forgot-password, reset-password
export {
  ForgotPasswordScreen,
  GetStartedScreen,
  ResetPasswordScreen,
} from './auth/common';
// Auth customer
export { LoginScreen, RegisterCustomerScreen } from './auth/customer';
// Auth provider
export { RegisterProviderScreen } from './auth/provider';

// Main common – shared between customer and provider
export { ChangePasswordScreen, EditProfileScreen } from './main/common';

// Main customer – default exports for backward compatibility
export { CustomerDashboardScreen as DashboardScreen } from './main/customer';
export { CustomerProfileScreen as ProfileScreen } from './main/customer';
