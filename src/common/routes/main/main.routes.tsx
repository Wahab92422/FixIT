import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import { connect } from 'react-redux';
import { ScreenEnum } from '../../constants';
import { RootState } from '../../redux/store';
import { ChangePasswordScreen, EditProfileScreen } from '../../screens/main/common';
import ProviderOnboardingScreen from '../../screens/main/provider/onboarding-screen/onboarding-screen';
import { MainNavParamList } from '../param-list';
import CustomerBottomTabNav from './customer-bottom-tabs.routes';
import ProviderBottomTabNav from './provider-bottom-tabs.routes';

interface IProps {
  userRole?: string;
  onboardingComplete: boolean;
}

const { Navigator, Screen } = createNativeStackNavigator<MainNavParamList>();
const MainNav: React.FC<IProps> = ({ userRole, onboardingComplete }) => {
  const BottomTabNav = userRole === 'provider' ? ProviderBottomTabNav : CustomerBottomTabNav;
  const isProvider = userRole === 'provider';
  const initialRoute =
    isProvider && !onboardingComplete ? ScreenEnum.ProviderOnboarding : ScreenEnum.BottomTabNav;
  return (
    <Navigator
      initialRouteName={initialRoute}
      screenOptions={{ headerShown: false, gestureEnabled: false }}>
      <Screen name={ScreenEnum.BottomTabNav} component={BottomTabNav} />
      <Screen name={ScreenEnum.EditProfile} component={EditProfileScreen} />
      <Screen name={ScreenEnum.ChangePassword} component={ChangePasswordScreen} />
      <Screen name={ScreenEnum.ProviderOnboarding} component={ProviderOnboardingScreen} />
    </Navigator>
  );
};

const mapStateToProps = (state: RootState) => ({
  userRole: state.auth.currentUser?.role,
  onboardingComplete: state.auth.onboardingComplete,
});

export default connect(mapStateToProps)(MainNav);
