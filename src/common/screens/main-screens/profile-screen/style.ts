import {fonts} from '../../../constants';
import {Platform, StyleSheet} from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scroll: {
    flex: 1,
  },
  contentContainerStyle: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 32,
  },
  headerCard: {
    paddingVertical: 28,
    paddingHorizontal: 24,
    borderRadius: 20,
    borderWidth: 1,
    alignItems: 'center',
    marginBottom: 20,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: {width: 0, height: 2},
        shadowOpacity: 0.06,
        shadowRadius: 12,
      },
      android: {elevation: 3},
    }),
  },
  headerIconWrap: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  name: {
    fontSize: 22,
    fontFamily: fonts.MONASANS_BOLD,
    letterSpacing: -0.3,
    marginBottom: 4,
    textAlign: 'center',
  },
  role: {
    fontSize: 14,
    fontFamily: fonts.MONASANS_MEDIUM,
    textAlign: 'center',
  },
  card: {
    width: '100%',
    padding: 22,
    borderRadius: 18,
    borderWidth: 1,
    marginBottom: 16,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: {width: 0, height: 1},
        shadowOpacity: 0.04,
        shadowRadius: 8,
      },
      android: {elevation: 2},
    }),
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  mainLabel: {
    fontSize: 13,
    fontFamily: fonts.MONASANS_BOLD,
    letterSpacing: 0.2,
  },
  editBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    paddingHorizontal: 4,
  },
  edit: {
    fontSize: 15,
    fontFamily: fonts.MONASANS_SEMIBOLD,
    marginLeft: 6,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    marginBottom: 16,
    backgroundColor: '#E2E8F0',
  },
  innerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  label: {
    width: 100,
    fontSize: 14,
    fontFamily: fonts.MONASANS_MEDIUM,
    opacity: 0.9,
  },
  value: {
    flex: 1,
    fontSize: 15,
    fontFamily: fonts.MONASANS_SEMIBOLD,
    textAlign: 'right',
  },
  btn: {
    marginTop: 18,
    borderRadius: 12,
    paddingVertical: 14,
  },
  btnText: {
    fontSize: 15,
    fontFamily: fonts.MONASANS_SEMIBOLD,
    color: '#fff',
  },
});
