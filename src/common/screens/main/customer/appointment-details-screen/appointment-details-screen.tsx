/**
 * Appointment Details: customer view of a single booking (status, date, address, notes).
 */
import type { RouteProp } from '@react-navigation/native';
import { useRoute } from '@react-navigation/native';
import { Calendar, Clock, FileText, MapPin } from 'lucide-react-native';
import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { CustomHeader, RNText } from '../../../../components';
import { fonts } from '../../../../constants';
import { useTheme } from '../../../../contexts/theme-context';
import type { BookingStatus } from '../../../../data/models/domain';
import type { MainNavParamList } from '../../../../routes/param-list';

function formatStatus(status: BookingStatus): string {
  return status.replace(/_/g, ' ');
}

function formatDateTime(iso: string): string {
  if (!iso) return '—';
  const d = new Date(iso);
  return d.toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function getStatusPillColors(
  status: BookingStatus,
  theme: { primary: string; textTertiary: string },
): { bg: string; text: string } {
  switch (status) {
    case 'pending':
      return { bg: theme.primary + '22', text: theme.primary };
    case 'confirmed':
    case 'in_progress':
      return { bg: theme.primary + '28', text: theme.primary };
    case 'completed':
      return { bg: theme.primary + '18', text: theme.primary };
    case 'cancelled':
      return { bg: theme.textTertiary + '28', text: theme.textTertiary };
    default:
      return { bg: theme.primary + '18', text: theme.primary };
  }
}

const AppointmentDetailsScreen = () => {
  const { theme } = useTheme();
  const route = useRoute<RouteProp<MainNavParamList, 'AppointmentDetails'>>();
  const { booking } = route.params;

  if (!booking) {
    return (
      <View style={[styles.container, { backgroundColor: theme.background }]}>
        <CustomHeader title="Appointment" isGoBack />
        <View style={[styles.centered, { backgroundColor: theme.background }]}>
          <RNText style={[styles.emptyText, { color: theme.textTertiary }]}>
            Appointment not found
          </RNText>
        </View>
      </View>
    );
  }

  const pill = getStatusPillColors(booking.status, theme);
  const hasAddress = Boolean(booking.address?.trim());
  const hasNotes = Boolean(booking.notes?.trim());

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <CustomHeader title="Appointment details" isGoBack />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
          <View style={[styles.statusPill, { backgroundColor: pill.bg }]}>
            <RNText style={[styles.statusLabel, { color: pill.text }]}>
              {formatStatus(booking.status)}
            </RNText>
          </View>

          <View style={[styles.section, { borderColor: theme.border }]}>
            <RNText style={[styles.sectionTitle, { color: theme.text }]}>Date & time</RNText>
            <View style={styles.row}>
              <Calendar size={20} color={theme.textSecondary} strokeWidth={2} />
              <RNText style={[styles.label, { color: theme.textSecondary }]}>Start</RNText>
              <RNText style={[styles.value, { color: theme.text }]}>
                {formatDateTime(booking.startAt)}
              </RNText>
            </View>
            <View style={styles.row}>
              <Clock size={20} color={theme.textSecondary} strokeWidth={2} />
              <RNText style={[styles.label, { color: theme.textSecondary }]}>End</RNText>
              <RNText style={[styles.value, { color: theme.text }]}>
                {formatDateTime(booking.endAt)}
              </RNText>
            </View>
          </View>

          {hasAddress && (
            <View style={[styles.section, { borderColor: theme.border }]}>
              <RNText style={[styles.sectionTitle, { color: theme.text }]}>Address</RNText>
              <View style={styles.row}>
                <MapPin size={20} color={theme.textSecondary} strokeWidth={2} />
                <RNText style={[styles.addressValue, { color: theme.text }]}>
                  {booking.address}
                </RNText>
              </View>
            </View>
          )}

          {hasNotes && (
            <View style={[styles.section, { borderColor: theme.border }]}>
              <RNText style={[styles.sectionTitle, { color: theme.text }]}>Notes</RNText>
              <View style={styles.row}>
                <FileText size={20} color={theme.textSecondary} strokeWidth={2} />
                <RNText style={[styles.notesValue, { color: theme.text }]}>{booking.notes}</RNText>
              </View>
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { flex: 1 },
  scrollContent: { padding: 20, paddingBottom: 32 },
  card: {
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
  },
  statusPill: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginBottom: 20,
  },
  statusLabel: {
    fontSize: 14,
    fontFamily: fonts.MONASANS_SEMIBOLD,
    textTransform: 'capitalize',
  },
  section: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 12,
    backgroundColor: 'transparent',
  },
  sectionTitle: {
    fontSize: 15,
    fontFamily: fonts.MONASANS_SEMIBOLD,
    marginBottom: 10,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    marginBottom: 8,
  },
  label: {
    fontSize: 14,
    fontFamily: fonts.MONASANS_MEDIUM,
    minWidth: 40,
  },
  value: {
    flex: 1,
    fontSize: 14,
    fontFamily: fonts.MONASANS_REGULAR,
  },
  addressValue: {
    flex: 1,
    fontSize: 14,
    fontFamily: fonts.MONASANS_REGULAR,
  },
  notesValue: {
    flex: 1,
    fontSize: 14,
    fontFamily: fonts.MONASANS_REGULAR,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emptyText: { fontSize: 15, fontFamily: fonts.MONASANS_MEDIUM },
});

export default AppointmentDetailsScreen;
