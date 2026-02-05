import { colors, fonts } from '../../../../constants';
import { Platform, StyleSheet } from 'react-native';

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
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 16,
      },
      android: { elevation: 4 },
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
    lineHeight: 22,
    fontFamily: fonts.MONASANS_MEDIUM,
    marginBottom: 24,
    textAlign: 'center',
    paddingHorizontal: 8,
  },
  inputContainer: {
    marginBottom: 4,
  },
  button: {
    marginTop: 8,
    borderRadius: 14,
    paddingVertical: 16,
  },
  btnBack: {
    marginTop: 14,
    borderRadius: 14,
    paddingVertical: 14,
    backgroundColor: colors.white,
    borderWidth: 1.5,
  },
  btnText: {
    fontSize: 16,
    lineHeight: 22,
    fontFamily: fonts.MONASANS_SEMIBOLD,
  },
  btnBackText: {
    fontSize: 15,
    lineHeight: 22,
    fontFamily: fonts.MONASANS_SEMIBOLD,
  },
});
