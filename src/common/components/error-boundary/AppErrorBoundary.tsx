import React, {Component, ErrorInfo, ReactNode} from 'react';
import {Pressable, Text, View} from 'react-native';
import Logger from '../../services/log-service';
import styles from './style';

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
        <View style={styles.container}>
          <Text style={styles.message}>Something went wrong.</Text>
          <Pressable onPress={this.onRetry} style={styles.retryButton}>
            <Text style={styles.retryButtonText}>Try again</Text>
          </Pressable>
        </View>
      );
    }
    return this.props.children;
  }
}

export default AppErrorBoundary;
