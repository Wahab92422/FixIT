import { Platform, StyleSheet } from 'react-native';
import { fonts } from '../../../../constants';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scroll: {
    flex: 1,
  },
  contentContainerStyle: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 32,
  },
  header: {
    marginBottom: 8,
  },
  title: {
    fontSize: 24,
    fontFamily: fonts.MONASANS_BOLD,
    marginBottom: 8,
  },
  subTitle: {
    fontSize: 15,
    fontFamily: fonts.MONASANS_MEDIUM,
    lineHeight: 22,
    marginBottom: 24,
  },
  form: {
    padding: 24,
    borderRadius: 20,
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
  inputContainer: {
    marginBottom: 4,
  },
  button: {
    marginTop: 24,
    borderRadius: 14,
    paddingVertical: 16,
  },
  btnText: {
    fontSize: 16,
    lineHeight: 22,
    fontFamily: fonts.MONASANS_SEMIBOLD,
  },
});
