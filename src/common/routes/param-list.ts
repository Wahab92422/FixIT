import { RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { User } from '../data/models/domain';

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
};

//------------------------------------
export type MainRouteProp<T extends keyof MainNavParamList> = RouteProp<MainNavParamList, T>;

//------------------------------------
