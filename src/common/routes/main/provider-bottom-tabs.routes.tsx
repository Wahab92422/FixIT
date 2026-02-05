import {BottomTabBar} from '../../components';
import {ScreenEnum} from '../../constants';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {BottomTabsNavParamList} from '../param-list';
import {ProviderDashboardScreen, ProviderProfileScreen} from '../../screens/main/provider';
import React from 'react';

const {Navigator, Screen} = createBottomTabNavigator<BottomTabsNavParamList>();
const ProviderBottomTabNav: React.FC = () => (
  <Navigator
    initialRouteName={ScreenEnum.Dashoard}
    screenOptions={{headerShown: false}}
    tabBar={props => <BottomTabBar {...props} />}>
    <Screen
      name={ScreenEnum.Dashoard}
      component={ProviderDashboardScreen}
      options={{ tabBarLabel: ScreenEnum.Dashoard }}
    />
    <Screen
      name={ScreenEnum.Profile}
      component={ProviderProfileScreen}
      options={{ tabBarLabel: ScreenEnum.Profile }}
    />
  </Navigator>
);

export default ProviderBottomTabNav;
