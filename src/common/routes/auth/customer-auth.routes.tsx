import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import { ScreenEnum } from '../../constants';
import {
  ForgotPasswordScreen,
  GetStartedScreen,
  ResetPasswordScreen,
} from '../../screens/auth/common';
import { LoginScreen, RegisterCustomerScreen } from '../../screens/auth/customer';
import { AuthNavParamList } from '../param-list';

interface IProps {}

const { Navigator, Screen } = createNativeStackNavigator<AuthNavParamList>();
const CustomerAuthNav: React.FC<IProps> = () => {
  return (
    <Navigator initialRouteName={ScreenEnum.GetStarted} screenOptions={{ headerShown: false }}>
      <Screen name={ScreenEnum.GetStarted} component={GetStartedScreen} />
      <Screen name={ScreenEnum.Login} component={LoginScreen} />
      <Screen name={ScreenEnum.RegisterCustomer} component={RegisterCustomerScreen} />
      <Screen name={ScreenEnum.ResetPassword} component={ResetPasswordScreen} />
      <Screen name={ScreenEnum.ForgotPassword} component={ForgotPasswordScreen} />
    </Navigator>
  );
};

export default CustomerAuthNav;
