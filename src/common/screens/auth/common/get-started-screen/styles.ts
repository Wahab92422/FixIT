import {fonts} from '../../../../constants';
import {Platform, StyleSheet} from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 28,
  },
  content: {
    alignItems: 'center',
    maxWidth: 360,
    alignSelf: 'center',
    width: '100%',
  },
  iconWrap: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: {width: 0, height: 2},
        shadowOpacity: 0.06,
        shadowRadius: 8,
      },
      android: {elevation: 3},
    }),
  },
  logo: {
    fontSize: 36,
    fontFamily: fonts.MONASANS_EXTRA_BOLD,
    letterSpacing: -0.8,
    marginBottom: 10,
  },
  tagline: {
    fontSize: 20,
    fontFamily: fonts.MONASANS_SEMIBOLD,
    marginBottom: 10,
    textAlign: 'center',
  },
  desc: {
    fontSize: 15,
    fontFamily: fonts.MONASANS_REGULAR,
    marginBottom: 36,
    textAlign: 'center',
    lineHeight: 22,
    paddingHorizontal: 8,
  },
  buttons: {
    width: '100%',
  },
  cta: {
    width: '100%',
    borderRadius: 14,
    paddingVertical: 16,
    marginBottom: 14,
  },
  ctaText: {
    fontSize: 17,
    fontFamily: fonts.MONASANS_SEMIBOLD,
    color: '#fff',
  },
  ctaSecondary: {
    width: '100%',
    borderWidth: 2,
    borderRadius: 14,
    paddingVertical: 16,
    marginBottom: 14,
  },
  ctaTertiary: {
    width: '100%',
    borderWidth: 2,
    borderRadius: 14,
    paddingVertical: 16,
  },
  ctaSecondaryText: {
    fontSize: 17,
    fontFamily: fonts.MONASANS_SEMIBOLD,
  },
});
