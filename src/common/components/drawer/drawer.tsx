import CustomImage from '../custom-image';
import ProgressDialog from '../progress-dialog';
import RNText from '../rn-text';
import {useTheme} from '../../contexts/theme-context';
import {User} from '../../data/models/domain';
import {DrawerItem} from '@react-navigation/drawer';
import {DrawerActions, useNavigation} from '@react-navigation/native';
import {clearAllAuthStates, setCurrentUser, setLogoutLoading} from '../../redux/slice/auth/auth-slice';
import store, {RootState} from '../../redux/store';
import {HelperService, signOut} from '../../services';
import {LogOut} from 'lucide-react-native';
import React, {JSX, memo} from 'react';
import {ScrollView, View} from 'react-native';
import VersionInfo from 'react-native-version-info';
import {connect} from 'react-redux';
import styles from './style';

//-----------------------------
interface IDrawerContentProps {
  currentUser?: User;
  logoutLoading: boolean;
}

interface IDrawerItemProps {
  label: string;
  Icon: JSX.Element;
  color?: string;
  onPress: () => void;
}

//-----------------------------
const mapStateToProps = (state: RootState) => {
  return {
    currentUser: state.auth?.currentUser,
    logoutLoading: state.auth?.logoutLoading,
  };
};

//-----------------------------------------------------------------
const Drawer = memo(({logoutLoading, currentUser}: IDrawerContentProps) => {
  const {theme} = useTheme();
  const dispatch = store.store.dispatch;
  const navigation = useNavigation();

  const drawerTopItems: Array<IDrawerItemProps> = [];

  const drawerBottomItems: Array<IDrawerItemProps> = [
    {
      label: 'Logout',
      Icon: <LogOut color={theme.red} size={20} />,
      color: theme.red,
      onPress: () => {
        logout();
      },
    },
  ];

  const logout = async () => {
    navigation?.dispatch(DrawerActions.closeDrawer());
    dispatch(setLogoutLoading(true));
    try {
      await signOut();
      dispatch(setCurrentUser(undefined));
      dispatch(clearAllAuthStates());
      HelperService.getInstance()?.clearAllStates();
    } catch {
      // ignore
    } finally {
      dispatch(setLogoutLoading(false));
    }
  };

  const RenderDrawerItem = ({
    onPress,
    label,
    Icon,
    color = theme.primary,
  }: IDrawerItemProps) => (
    <DrawerItem
      inactiveTintColor={color}
      label={({focused}) => {
        return (
          <View style={styles.drawerItemContainer}>
            <RNText style={[styles.itemText, {color: color}]}>{label}</RNText>
          </View>
        );
      }}
      icon={({color, size}) => Icon}
      onPress={onPress}
    />
  );

  const dynamicStyles = {
    container: {backgroundColor: theme.surface},
    line: {backgroundColor: theme.border},
    userName: {color: theme.text},
    profile: {color: theme.textTertiary},
    avatarWrapper: {backgroundColor: theme.lightBg},
    itemText: {color: theme.text},
    caption: {color: theme.textTertiary},
  };

  return (
    <>
      <View style={[styles.container, dynamicStyles.container]}>
        <View style={styles.userInfoSection}>
          <View style={[styles.avatarWrapper, dynamicStyles.avatarWrapper]}>
            <CustomImage
              imageStyles={styles.avatar}
              url="https://plus.unsplash.com/premium_photo-1689568126014-06fea9d5d341?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170"
            />
          </View>
          <View style={{flex: 1}}>
            <RNText style={[styles.userName, dynamicStyles.userName]}>
              {currentUser?.name}
            </RNText>
            <RNText style={[styles.profile, dynamicStyles.profile]}>
              {currentUser?.role}
            </RNText>
          </View>
        </View>
        <View style={[styles.line, dynamicStyles.line]} />
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={{paddingStart: 10}}>
            {drawerTopItems?.map((item, index) => (
              <RenderDrawerItem
                key={item?.label}
                onPress={item?.onPress}
                Icon={item?.Icon}
                label={item?.label}
              />
            ))}
          </View>
          {/* <View style={styles.line} /> */}
          <View style={styles.midContainer}>
            {drawerBottomItems?.map((item, index) => (
              <RenderDrawerItem
                key={item?.label}
                onPress={item?.onPress}
                Icon={item?.Icon}
                label={item?.label}
                color={item?.color}
              />
            ))}
          </View>
        </ScrollView>
      </View>

      <View style={[styles.footer, dynamicStyles.container]}>
        <RNText style={[styles.caption, dynamicStyles.caption]}>
          Version {VersionInfo.appVersion}
        </RNText>
      </View>
      {logoutLoading && <ProgressDialog visible={logoutLoading} />}
    </>
  );
});

export default connect(mapStateToProps)(Drawer);
