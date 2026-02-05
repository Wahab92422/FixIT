import NetInfo from '@react-native-community/netinfo';
import { NavigationContainer } from '@react-navigation/native';
import React, { useEffect } from 'react';
import { StatusBar } from 'react-native';
import FlashMessage from 'react-native-flash-message';
import { SafeAreaView } from 'react-native-safe-area-context';
import SplashScreen from 'react-native-splash-screen';
import { connect } from 'react-redux';
import { ToastView } from '../components';
import { useTheme } from '../contexts/theme-context';
import { User } from '../data/models/domain';
import { isReadyRef, navigationRef, routeNameRef } from '../navigation-helper';
import { RootState } from '../redux/store';
import { HelperService, seedServicesOnStartup } from '../services';
import AuthNav from './auth/auth.routes';
import DrawerNavRoutes from './main/drawer-nav.routes';
import { getRoutesStyles } from './style';
interface IProps {
  currentUser?: User;
  toastMessage?: string;
}

const mapStateToProps = (state: RootState) => {
  return {
    currentUser: state.auth.currentUser,
    toastMessage: state.toast.message,
  };
};

//-----------------------------------------
const Routes: React.FC<IProps> = ({ currentUser, toastMessage }) => {
  const { theme } = useTheme();
  const styles = getRoutesStyles(theme);

  useEffect(() => {
    seedServicesOnStartup();
  }, []);

  useEffect(() => {
    const unsubscribe = NetInfo?.addEventListener(state => {
      HelperService?.getInstance()?.showNetworkStatus(
        state.isConnected ? state.isConnected : false,
      );
    });

    return () => {
      unsubscribe();
    };
  }, []);

  return (
    <>
      <SafeAreaView style={styles.safeAreaTop} edges={{ top: 'additive' }} />
      <NavigationContainer
        ref={navigationRef}
        onReady={() => {
          setTimeout(() => {
            SplashScreen.hide();
          }, 2000);
          routeNameRef.current = navigationRef?.current?.getCurrentRoute()?.name;
          isReadyRef.current = true;
        }}>
        {toastMessage && <ToastView />}
        <FlashMessage position={'bottom'} textProps={{ allowFontScaling: false }} />
        <StatusBar backgroundColor={theme.primaryDark} barStyle="dark-content" />
        {currentUser ? <DrawerNavRoutes /> : <AuthNav />}
      </NavigationContainer>
      <SafeAreaView style={styles.safeAreaBottom(!!currentUser)} edges={{ bottom: 'additive' }} />
    </>
  );
};

export default connect(mapStateToProps)(Routes);
