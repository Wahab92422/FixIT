/**
 * FixIT root entry. Renders Provider or Customer app based on APP_VARIANT.
 * Set APP_VARIANT=provider or APP_VARIANT=customer in .env (e.g. .env.provider / .env.customer).
 */
import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import config from './common/configs';
import { initializeFirebase } from './common/configs/firebase-config';
import CustomerApp from './customerApp/App';
import ProviderApp from './providerApp/App';

// Initialize Firebase before any auth/firestore usage
initializeFirebase();

const App = () => {
  const isProvider = config?.APP_VARIANT === 'provider';
  const RootApp = isProvider ? ProviderApp : CustomerApp;
  const FallbackApp = isProvider ? CustomerApp : ProviderApp;
  const Component = RootApp ?? FallbackApp;
  return <SafeAreaProvider>{Component ? <Component /> : null}</SafeAreaProvider>;
};

export default App;
