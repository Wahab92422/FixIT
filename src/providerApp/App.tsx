import { AppErrorBoundary } from '../common/components';
import { ThemeProvider } from '../common/contexts/theme-context';
import React from 'react';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { store, persistor } from '../common/redux/store';
import Routes from '../common/routes/routes';

/**
 * FixIT Provider app entry. Uses shared common routes and screens.
 */
const ProviderApp = () => (
  <Provider store={store}>
    <PersistGate loading={null} persistor={persistor}>
      <AppErrorBoundary>
        <ThemeProvider>
          <Routes />
        </ThemeProvider>
      </AppErrorBoundary>
    </PersistGate>
  </Provider>
);

export default ProviderApp;
