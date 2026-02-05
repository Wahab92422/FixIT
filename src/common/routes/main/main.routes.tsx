import {ScreenEnum} from '../../constants';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {MainNavParamList} from '../param-list';
import {ChangePasswordScreen, EditProfileScreen} from '../../screens';
import React from 'react';
import BottomTabNav from './bottom-tabs.routes';

interface IProps {}

const {Navigator, Screen} = createNativeStackNavigator<MainNavParamList>();
const MainNav: React.FC<IProps> = () => {
  return (
    <Navigator
      initialRouteName={ScreenEnum.BottomTabNav}
      screenOptions={{headerShown: false, gestureEnabled: false}}>
      <Screen name={ScreenEnum.BottomTabNav} component={BottomTabNav} />
      <Screen name={ScreenEnum.EditProfile} component={EditProfileScreen} />
      <Screen
        name={ScreenEnum.ChangePassword}
        component={ChangePasswordScreen}
      />
    </Navigator>
  );
};

export default MainNav;
