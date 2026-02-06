import authReducer from './auth/auth-slice';
import bookingRequestReducer from './booking-request/booking-request-slice';
import bookingsReducer from './bookings/bookings-slice';
import netInfoReducer from './common/net-info-slice';
import permissionReducer from './common/permission-slice';
import themeReducer from './common/theme-slice';
import toastReducer from './common/toast-message-slice';
import providerDashboardReducer from './provider-dashboard/provider-dashboard-slice';
import providerDetailsReducer from './provider-details/provider-details-slice';
import providerSelectionReducer from './provider-selection/provider-selection-slice';
import servicesReducer from './services/services-slice';

export {
  authReducer,
  bookingRequestReducer,
  bookingsReducer,
  netInfoReducer,
  permissionReducer,
  providerDashboardReducer,
  providerDetailsReducer,
  providerSelectionReducer,
  servicesReducer,
  themeReducer,
  toastReducer,
};
