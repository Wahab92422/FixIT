import { RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { Booking, User } from '../data/models/domain';

//------------------------------
export type AuthNavParamList = {
  GetStarted: undefined;
  Login: undefined;
  RegisterCustomer: undefined;
  RegisterProvider: undefined;
  ForgotPassword: undefined;
  ResetPassword: { userInfo: User };
};

export type AuthRouteProp<T extends keyof AuthNavParamList> = RouteProp<AuthNavParamList, T>;

export type AuthNavigationProp<T extends keyof AuthNavParamList> = NativeStackNavigationProp<
  AuthNavParamList,
  T
>;

//------------------------------

export type BottomTabsNavParamList = {
  Dashoard: undefined;
  Services: undefined;
  Bookings: undefined;
  Profile: undefined;
};

export type BottomTabsRouteProp<T extends keyof BottomTabsNavParamList> = RouteProp<
  BottomTabsNavParamList,
  T
>;

export type BottomTabsNavigationProp<T extends keyof BottomTabsNavParamList> =
  NativeStackNavigationProp<BottomTabsNavParamList, T>;

//-----------------------------

export type DrawerNavParamList = {
  MainNav: undefined;
};

//------------------------------------
export type DrawerRouteProp<T extends keyof DrawerNavParamList> = RouteProp<DrawerNavParamList, T>;

//-------------------------------------

export type MainNavParamList = {
  BottomTabNav: undefined;
  ChangePassword: undefined;
  EditProfile: undefined;
  ProviderOnboarding: undefined;
  ProviderSelection: { serviceId: string; serviceName?: string };
  ProviderDetails: { providerId: string };
  BookingRequest: { providerId: string; serviceId?: string };
  OrderDetails: { booking: Booking };
  ProviderBookingRequests: undefined;
  BookingHistory: undefined;
  BookingDetails: { bookingId: string };
};

//------------------------------------
export type MainRouteProp<T extends keyof MainNavParamList> = RouteProp<MainNavParamList, T>;

//------------------------------------
