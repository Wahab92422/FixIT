import {ThemeProvider} from '@contexts/theme-context';
import React, {Component, ErrorInfo, ReactNode} from 'react';
import {Pressable, Text, View} from 'react-native';
import {Provider} from 'react-redux';
import {store, persistor} from './redux/store';
import Routes from './routes/routes';
import {PersistGate} from 'redux-persist/integration/react';
import Logger from './services/log-service';

interface AppErrorBoundaryProps {
  children: ReactNode;
}

interface AppErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

class AppErrorBoundary extends Component<
  AppErrorBoundaryProps,
  AppErrorBoundaryState
> {
  state: AppErrorBoundaryState = {hasError: false, error: null};

  static getDerivedStateFromError(error: Error): AppErrorBoundaryState {
    return {hasError: true, error};
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    Logger.log(
      'AppErrorBoundary',
      String(error?.message ?? error) + (errorInfo?.componentStack ?? ''),
    );
  }

  onRetry = (): void => {
    this.setState({hasError: false, error: null});
  };

  render(): ReactNode {
    if (this.state.hasError && this.state.error) {
      return (
        <View
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            padding: 24,
          }}>
          <Text
            style={{fontSize: 18, marginBottom: 16, textAlign: 'center'}}>
            Something went wrong.
          </Text>
          <Pressable
            onPress={this.onRetry}
            style={{
              paddingVertical: 12,
              paddingHorizontal: 24,
              backgroundColor: '#0066cc',
              borderRadius: 8,
            }}>
            <Text style={{color: '#fff', fontSize: 16}}>Try again</Text>
          </Pressable>
        </View>
      );
    }
    return this.props.children;
  }
}

const App = () => (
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

export default App;
