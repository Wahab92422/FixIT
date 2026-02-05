import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AuthNavParamList } from '../param-list';
import {
  ForgotPasswordScreen,
  GetStartedScreen,
  LoginScreen,
  RegisterScreen,
  RegisterCustomerScreen,
  RegisterProviderScreen,
  ResetPasswordScreen,
} from '../../screens';
import React from 'react';
import { ScreenEnum } from '../../constants';

interface IProps {}

const { Navigator, Screen } = createNativeStackNavigator<AuthNavParamList>();
const AuthNav: React.FC<IProps> = () => {
  return (
    <>
      <Navigator initialRouteName={ScreenEnum.GetStarted} screenOptions={{ headerShown: false }}>
        <Screen name={ScreenEnum.GetStarted} component={GetStartedScreen} />
        <Screen name={ScreenEnum.Login} component={LoginScreen} />
        <Screen name={ScreenEnum.Register} component={RegisterScreen} />
        <Screen name={ScreenEnum.RegisterCustomer} component={RegisterCustomerScreen} />
        <Screen name={ScreenEnum.RegisterProvider} component={RegisterProviderScreen} />
        <Screen name={ScreenEnum.ResetPassword} component={ResetPasswordScreen} />
        <Screen name={ScreenEnum.ForgotPassword} component={ForgotPasswordScreen} />
      </Navigator>
    </>
  );
};

export default AuthNav;
