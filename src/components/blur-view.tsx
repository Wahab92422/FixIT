import {BlurView} from '@danielsaraldi/react-native-blur-view';
import React, {JSX} from 'react';
import {
  Dimensions,
  Platform,
  StyleProp,
  StyleSheet,
  View,
  ViewStyle,
} from 'react-native';

type IProps = {
  children?: Array<JSX.Element> | JSX.Element;
  style?: StyleProp<ViewStyle>;
};

const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

const BackgroundBlurView: React.FC<IProps> = ({style, children}) => {
  if (Platform.OS === 'ios') {
    return (
      <BlurView targetId="blur" style={[styles.container, style]} type="light" radius={10}>
        {children}
      </BlurView>
    );
  } else {
    // Android implementation - use a semi-transparent overlay instead of blur
    return (
      <View style={[styles.container, style]}>
        <View style={styles.androidBlurOverlay} />
        {children && <View style={styles.content}>{children}</View>}
      </View>
    );
  }
};

export default BackgroundBlurView;

//------------------------------------
const styles = StyleSheet.create({
  container: {
    height: windowHeight,
    width: windowWidth,
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
  },
  content: {
    flex: 1,
    zIndex: 1,
  },
  androidBlurOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255, 255, 255, 0.8)', // Semi-transparent white overlay
    zIndex: 0,
  },
});
