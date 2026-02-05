import { ToastView } from '@components';
import { useTheme } from '@contexts/theme-context';
import { User } from '@domain-models';
import NetInfo from '@react-native-community/netinfo';
import { NavigationContainer } from '@react-navigation/native';
import { RootState } from '@redux/store';
import { HelperService } from '@services';
import React, { useEffect } from 'react';
import { StatusBar } from 'react-native';
import FlashMessage from 'react-native-flash-message';
import { SafeAreaView } from 'react-native-safe-area-context';
import SplashScreen from 'react-native-splash-screen';
import { connect } from 'react-redux';
import { isReadyRef, navigationRef, routeNameRef } from '../../navigation-helper';
import AuthNav from './auth/auth.routes';
import DrawerNavRoutes from './main/drawer-nav.routes';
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
      <SafeAreaView
        style={{
          backgroundColor: theme.primaryDark,
        }}
        edges={{ top: 'additive' }}
      />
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
        <StatusBar backgroundColor={theme.primaryDark} barStyle="light-content" />
        {currentUser ? <DrawerNavRoutes /> : <AuthNav />}
      </NavigationContainer>
      <SafeAreaView
        style={{
          backgroundColor: currentUser ? theme.surface : theme.primary,
        }}
        edges={{ bottom: 'additive' }}
      />
    </>
  );
};

export default connect(mapStateToProps)(Routes);
