import {Drawer} from '../../components';
import {ScreenEnum} from '../../constants';
import {User} from '../../data/models/domain';
import {createDrawerNavigator} from '@react-navigation/drawer';
import store, {RootState} from '../../redux/store';
import {DrawerNavParamList} from '../param-list';
import React, {memo} from 'react';
import {connect} from 'react-redux';
import MainNav from './main.routes';

//-----------------
interface IProps {
  currentUser?: User;
  showPermissionModal: boolean;
}

//------------------------------------------------------------------------
const mapStateToProps = (state: RootState) => {
  return {
    currentUser: state.auth.currentUser,
    showPermissionModal: state.permission.showPermissionModal,
  };
};

//------------------------------------------------------------------------
const {Navigator, Screen} = createDrawerNavigator<DrawerNavParamList>();
const DrawerNav = memo(({currentUser, showPermissionModal}: IProps) => {
  const dispatch = store.store.dispatch;

  return (
    <Navigator
      drawerContent={({navigation}) => <Drawer />}
      screenOptions={{
        headerShown: false,
        drawerType: 'back',
        swipeEnabled: false,
      }}>
      <Screen name={ScreenEnum.MainNav} component={MainNav} />
    </Navigator>
  );
});
export default connect(mapStateToProps)(DrawerNav);
