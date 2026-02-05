import {colors, fonts} from '../constants';
import {setToastMessage} from '../redux/slice/common/toast-message-slice';
import store, {RootState} from '../redux/store';
import React, {useEffect, useRef} from 'react';
import {Animated, Dimensions, PanResponder, StyleSheet} from 'react-native';
import {connect} from 'react-redux';
import RNText from './rn-text';

const SCREEN_WIDTH = Dimensions.get('window').width;

//---------------------------------------------
const mapStateToProps = (state: RootState) => ({
  message: state.toast.message,
});

//---------------------------------------------

interface ToastViewProps {
  message?: string;
  offset?: number;
}

//---------------------------------------------

const ToastView = ({message}: ToastViewProps) => {
  const dispatch = store.store.dispatch;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideY = useRef(new Animated.Value(-100)).current;
  const slideX = useRef(new Animated.Value(0)).current;

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, gesture) => Math.abs(gesture.dx) > 20,
      onPanResponderMove: (_, gesture) => {
        slideX.setValue(gesture.dx);
      },
      onPanResponderRelease: (_, gesture) => {
        if (Math.abs(gesture.dx) > SCREEN_WIDTH * 0.3) {
          Animated.timing(slideX, {
            toValue: gesture.dx > 0 ? SCREEN_WIDTH : -SCREEN_WIDTH,
            duration: 200,
            useNativeDriver: true,
          }).start(() => {
            dispatch(setToastMessage(''));
            slideX.setValue(0);
          });
        } else {
          Animated.spring(slideX, {
            toValue: 0,
            useNativeDriver: true,
          }).start();
        }
      },
    }),
  ).current;

  useEffect(() => {
    let timer: NodeJS.Timeout;

    if (message) {
      // Animate in
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(slideY, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();

      // Auto-dismiss
      timer = setTimeout(() => {
        Animated.parallel([
          Animated.timing(fadeAnim, {
            toValue: 0,
            duration: 300,
            useNativeDriver: true,
          }),
          Animated.timing(slideY, {
            toValue: -100,
            duration: 300,
            useNativeDriver: true,
          }),
        ]).start(() => {
          dispatch(setToastMessage(''));
        });
      }, 3000);
    }

    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [message]);

  return message ? (
    <Animated.View
      {...panResponder.panHandlers}
      style={[
        styles.container,
        {
          backgroundColor: colors.primary,
          opacity: fadeAnim,
          transform: [{translateY: slideY}, {translateX: slideX}],
        },
      ]}>
      <RNText style={styles.textStyle}>{message}</RNText>
    </Animated.View>
  ) : null;
};

export default connect(mapStateToProps)(ToastView);

const styles = StyleSheet.create({
  container: {
    width: '95%',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 99999999,
    position: 'absolute',
    top: 80,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 6,
    alignSelf: 'center',
    shadowColor: colors.black,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.23,
    shadowRadius: 2.62,
    elevation: 2,
  },
  textStyle: {
    color: colors.white,
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
    fontFamily: fonts.MONASANS_SEMIBOLD,
  },
});
