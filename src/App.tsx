/**
 * FixIT root entry. Renders Provider or Customer app based on APP_VARIANT.
 * Set APP_VARIANT=provider or APP_VARIANT=customer in .env (e.g. .env.provider / .env.customer).
 */
import React from 'react';
import config from './common/configs';
import { initializeFirebase } from './common/configs/firebase-config';

// Initialize Firebase before any auth/firestore usage
initializeFirebase();
import CustomerApp from './customerApp/App';
import ProviderApp from './providerApp/App';

const App = () => {
  const isProvider = config?.APP_VARIANT === 'provider';
  const RootApp = isProvider ? ProviderApp : CustomerApp;
  const FallbackApp = isProvider ? CustomerApp : ProviderApp;
  const Component = RootApp ?? FallbackApp;
  return Component ? <Component /> : null;
};

export default App;
