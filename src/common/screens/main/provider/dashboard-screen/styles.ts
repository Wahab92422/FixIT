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
  availabilityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.06)',
  },
  availabilityLabel: { fontSize: 15, fontFamily: fonts.MONASANS_MEDIUM },
  earningsCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 20,
    gap: 10,
  },
  earningsLabel: { flex: 1, fontSize: 14, fontFamily: fonts.MONASANS_MEDIUM },
  earningsValue: { fontSize: 18, fontFamily: fonts.MONASANS_BOLD },
  sectionTitle: { fontSize: 16, fontFamily: fonts.MONASANS_SEMIBOLD, marginBottom: 12 },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 20,
  },
  statCard: {
    width: '47%',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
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
  statIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  statValue: {
    fontSize: 24,
    fontFamily: fonts.MONASANS_BOLD,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    fontFamily: fonts.MONASANS_MEDIUM,
    textAlign: 'center',
  },
  centered: { paddingVertical: 24, alignItems: 'center' },
  emptyCard: {
    padding: 24,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
  },
  emptyText: { marginTop: 8, fontSize: 14, fontFamily: fonts.MONASANS_MEDIUM },
  bookingList: { gap: 12 },
  bookingCard: {
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
  },
  bookingStatus: { fontSize: 14, fontFamily: fonts.MONASANS_SEMIBOLD, textTransform: 'capitalize' },
  bookingMeta: { fontSize: 13, fontFamily: fonts.MONASANS_REGULAR, marginTop: 4 },
  actionsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 12 },
  actionBtn: { minWidth: 80 },
  inlineLoader: { paddingVertical: 16, alignItems: 'center' },
});
