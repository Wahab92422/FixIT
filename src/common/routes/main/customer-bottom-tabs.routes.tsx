import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import React from 'react';
import { BottomTabBar } from '../../components';
import { ScreenEnum } from '../../constants';
import {
  CustomerDashboardScreen,
  CustomerProfileScreen,
  CustomerServicesScreen,
} from '../../screens/main/customer';
import { BottomTabsNavParamList } from '../param-list';

const { Navigator, Screen } = createBottomTabNavigator<BottomTabsNavParamList>();
const CustomerBottomTabNav: React.FC = () => (
  <Navigator
    initialRouteName={ScreenEnum.Dashoard}
    screenOptions={{ headerShown: false }}
    tabBar={props => <BottomTabBar {...props} />}>
    <Screen
      name={ScreenEnum.Dashoard}
      component={CustomerDashboardScreen}
      options={{ tabBarLabel: ScreenEnum.Dashoard }}
    />
    <Screen
      name={ScreenEnum.Services}
      component={CustomerServicesScreen}
      options={{ tabBarLabel: ScreenEnum.Services }}
    />
    <Screen
      name={ScreenEnum.Profile}
      component={CustomerProfileScreen}
      options={{ tabBarLabel: ScreenEnum.Profile }}
    />
  </Navigator>
);

export default CustomerBottomTabNav;
