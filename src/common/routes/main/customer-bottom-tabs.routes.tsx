import {BottomTabBar} from '../../components';
import {ScreenEnum} from '../../constants';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {BottomTabsNavParamList} from '../param-list';
import {CustomerDashboardScreen, CustomerProfileScreen} from '../../screens/main/customer';
import React from 'react';

const {Navigator, Screen} = createBottomTabNavigator<BottomTabsNavParamList>();
const CustomerBottomTabNav: React.FC = () => (
  <Navigator
    initialRouteName={ScreenEnum.Dashoard}
    screenOptions={{headerShown: false}}
    tabBar={props => <BottomTabBar {...props} />}>
    <Screen
      name={ScreenEnum.Dashoard}
      component={CustomerDashboardScreen}
      options={{ tabBarLabel: ScreenEnum.Dashoard }}
    />
    <Screen
      name={ScreenEnum.Profile}
      component={CustomerProfileScreen}
      options={{ tabBarLabel: ScreenEnum.Profile }}
    />
  </Navigator>
);

export default CustomerBottomTabNav;
