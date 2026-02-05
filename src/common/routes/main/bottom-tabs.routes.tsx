import {BottomTabBar} from '../../components';
import {ScreenEnum} from '../../constants';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {BottomTabsNavParamList} from '../param-list';
import DashboardScreen from '../../screens/main-screens/dashboard-screen/dashboard-screen';
import ProfileScreen from '../../screens/main-screens/profile-screen/profile-screen';
import React from 'react';

const {Navigator, Screen} = createBottomTabNavigator<BottomTabsNavParamList>();
const BottomTabNav: React.FC = () => (
  <Navigator
    initialRouteName={ScreenEnum.Dashoard}
    screenOptions={{headerShown: false}}
    tabBar={props => <BottomTabBar {...props} />}>
    <Screen
      name={ScreenEnum.Dashoard}
      component={DashboardScreen}
      options={{ tabBarLabel: ScreenEnum.Dashoard }}
    />
    <Screen
      name={ScreenEnum.Profile}
      component={ProfileScreen}
      options={{ tabBarLabel: ScreenEnum.Profile }}
    />
  </Navigator>
);

export default BottomTabNav;
