import {fonts} from '../../../../constants';
import {Platform, StyleSheet} from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  form: {
    padding: 24,
    borderRadius: 20,
    marginHorizontal: 4,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: {width: 0, height: 4},
        shadowOpacity: 0.08,
        shadowRadius: 16,
      },
      android: {elevation: 4},
    }),
  },
  title: {
    fontSize: 24,
    lineHeight: 30,
    fontFamily: fonts.MONASANS_BOLD,
    marginBottom: 6,
    textAlign: 'center',
  },
  subTitle: {
    fontSize: 15,
    lineHeight: 20,
    fontFamily: fonts.MONASANS_MEDIUM,
    marginBottom: 24,
    textAlign: 'center',
  },
  inputContainer: {
    marginBottom: 4,
  },
  forgotPasswordContainer: {
    alignSelf: 'flex-end',
    marginTop: 4,
    marginBottom: 24,
    paddingVertical: 6,
    paddingHorizontal: 4,
  },
  forgotPasswordText: {
    fontSize: 15,
    fontFamily: fonts.MONASANS_SEMIBOLD,
  },
  button: {
    marginTop: 8,
    borderRadius: 14,
    paddingVertical: 16,
  },
  btnText: {
    fontSize: 16,
    lineHeight: 22,
    fontFamily: fonts.MONASANS_SEMIBOLD,
  },
  registerLinkContainer: {
    alignSelf: 'center',
    marginTop: 22,
    paddingVertical: 8,
  },
  registerLinkText: {
    fontSize: 15,
    fontFamily: fonts.MONASANS_SEMIBOLD,
  },
});
