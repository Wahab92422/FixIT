import { Platform, StyleSheet } from 'react-native';
import { fonts } from '../../../../constants';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 32,
  },
  welcomeCard: {
    padding: 24,
    borderRadius: 20,
    borderWidth: 1,
    marginBottom: 20,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.06,
        shadowRadius: 12,
      },
      android: { elevation: 3 },
    }),
  },
  welcomeIconWrap: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  welcomeTitle: {
    fontSize: 22,
    fontFamily: fonts.MONASANS_BOLD,
    marginBottom: 8,
    letterSpacing: -0.3,
  },
  welcomeSubtitle: {
    fontSize: 15,
    fontFamily: fonts.MONASANS_MEDIUM,
    lineHeight: 22,
  },
  quickRow: {
    flexDirection: 'row',
  },
  quickCardLeft: {
    marginRight: 7,
  },
  quickCardRight: {
    marginLeft: 7,
  },
  quickCard: {
    flex: 1,
    padding: 18,
    borderRadius: 16,
    borderWidth: 1,
    minHeight: 110,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.04,
        shadowRadius: 8,
      },
      android: { elevation: 2 },
    }),
  },
  quickLabel: {
    fontSize: 14,
    fontFamily: fonts.MONASANS_SEMIBOLD,
    marginTop: 10,
  },
  quickHint: {
    fontSize: 12,
    fontFamily: fonts.MONASANS_MEDIUM,
    marginTop: 2,
  },
  sectionTitle: {
    fontSize: 16,
    fontFamily: fonts.MONASANS_SEMIBOLD,
    marginBottom: 12,
  },
  centered: { paddingVertical: 24, alignItems: 'center' },
  emptyCard: {
    padding: 24,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
  },
  emptyText: { marginTop: 8, fontSize: 14, fontFamily: fonts.MONASANS_MEDIUM },
  serviceList: { gap: 8 },
  serviceRow: {
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
  },
  serviceName: { fontSize: 15, fontFamily: fonts.MONASANS_MEDIUM },
  bookingList: { gap: 8 },
  inlineLoader: { paddingVertical: 16, alignItems: 'center' },
});
