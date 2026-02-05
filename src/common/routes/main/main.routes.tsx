import {ScreenEnum} from '../../constants';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {MainNavParamList} from '../param-list';
import {ChangePasswordScreen, EditProfileScreen} from '../../screens/main/common';
import React from 'react';
import {connect} from 'react-redux';
import {RootState} from '../../redux/store';
import CustomerBottomTabNav from './customer-bottom-tabs.routes';
import ProviderBottomTabNav from './provider-bottom-tabs.routes';

interface IProps {
  userRole?: string;
}

const {Navigator, Screen} = createNativeStackNavigator<MainNavParamList>();
const MainNav: React.FC<IProps> = ({userRole}) => {
  const BottomTabNav = userRole === 'provider' ? ProviderBottomTabNav : CustomerBottomTabNav;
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

const mapStateToProps = (state: RootState) => ({
  userRole: state.auth.currentUser?.role,
});

export default connect(mapStateToProps)(MainNav);
