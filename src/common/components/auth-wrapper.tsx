import {fonts} from '../constants';
import {useTheme} from '../contexts/theme-context';
import {Wrench} from 'lucide-react-native';
import React, {JSX} from 'react';
import {StyleSheet, View} from 'react-native';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import RNText from './rn-text';

interface IProps {
  children?: JSX.Element;
}

const AuthWrapper = ({children}: IProps) => {
  const {theme} = useTheme();
  return (
    <View style={[styles.bg, {backgroundColor: theme.background}]}>
      <KeyboardAwareScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        extraHeight={20}
        enableOnAndroid
        enableAutomaticScroll
        showsVerticalScrollIndicator={false}
        bounces>
        <View style={styles.logoContainer}>
          <View style={[styles.logo, {backgroundColor: theme.surface}]}>
            <Wrench size={48} color={theme.primary} strokeWidth={2} />
          </View>
          <RNText style={[styles.brand, {color: theme.primary}]}>FixIT</RNText>
          <RNText style={[styles.subHeading, {color: theme.textSecondary}]}>
            Get things fixed, simply
          </RNText>
        </View>
        {children}
      </KeyboardAwareScrollView>
    </View>
  );
};

export default AuthWrapper;

const styles = StyleSheet.create({
  bg: {flex: 1},
  scroll: {flex: 1},
  scrollContent: {
    marginHorizontal: 24,
    paddingBottom: 48,
    paddingTop: 16,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 40,
    marginTop: '12%',
  },
  logo: {
    width: 88,
    height: 88,
    borderRadius: 44,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  brand: {
    fontSize: 32,
    fontFamily: fonts.MONASANS_EXTRA_BOLD,
    marginBottom: 6,
    letterSpacing: -0.5,
  },
  subHeading: {
    fontSize: 16,
    lineHeight: 22,
    fontFamily: fonts.MONASANS_MEDIUM,
    textAlign: 'center',
    paddingHorizontal: 16,
  },
});
