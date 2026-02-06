/**
 * Order Details: customer view of a single booking (status, date, address, notes).
 */
import type { RouteProp } from '@react-navigation/native';
import { useRoute } from '@react-navigation/native';
import { Calendar, Clock, FileText, MapPin } from 'lucide-react-native';
import React, { useCallback, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { connect } from 'react-redux';
import { ConfirmationModal, CustomHeader, PrimaryButton, RNText } from '../../../../components';
import { fonts } from '../../../../constants';
import { useTheme } from '../../../../contexts/theme-context';
import type { BookingStatus } from '../../../../data/models/domain';
import { updateBookingStatus } from '../../../../redux/slice/bookings/bookings-slice';
import { setToastMessage } from '../../../../redux/slice/common/toast-message-slice';
import type { RootState } from '../../../../redux/store';
import type { MainNavParamList } from '../../../../routes/param-list';

interface StateProps {
  updating: boolean;
}

interface DispatchProps {
  updateBookingStatus: (arg: { bookingId: string; newStatus: BookingStatus }) => void;
  setToastMessage: (msg: string) => void;
}

type Props = StateProps & DispatchProps;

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

const OrderDetailsScreen = ({
  updating,
  updateBookingStatus: updateStatus,
  setToastMessage: setToast,
}: Props) => {
  const { theme } = useTheme();
  const route = useRoute<RouteProp<MainNavParamList, 'OrderDetails'>>();
  const { booking } = route.params;
  const [showCancelModal, setShowCancelModal] = useState(false);

  const canCancel = booking && (booking.status === 'pending' || booking.status === 'confirmed');

  const handleCancelOrder = useCallback(() => {
    if (!booking) return;
    setShowCancelModal(true);
  }, [booking]);

  const handleConfirmCancel = useCallback(() => {
    if (!booking) return;
    updateStatus({ bookingId: booking.id, newStatus: 'cancelled' });
    setShowCancelModal(false);
    setToast('Order cancelled successfully');
  }, [booking, updateStatus, setToast]);

  const handleCloseModal = useCallback(() => {
    setShowCancelModal(false);
  }, []);

  if (!booking) {
    return (
      <View style={[styles.container, { backgroundColor: theme.background }]}>
        <CustomHeader title="Order" isGoBack />
        <View style={[styles.centered, { backgroundColor: theme.background }]}>
          <RNText style={[styles.emptyText, { color: theme.textTertiary }]}>
            Order not found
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
      <CustomHeader title="Order details" isGoBack />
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

          {/* Cancel Order Button */}
          {canCancel && (
            <View style={styles.actionContainer}>
              <PrimaryButton
                title="Cancel Order"
                onPress={handleCancelOrder}
                disabled={updating}
                loading={updating}
                style={[styles.cancelButton, { backgroundColor: theme.textTertiary }]}
              />
            </View>
          )}
        </View>
      </ScrollView>

      {/* Confirmation Modal */}
      <ConfirmationModal
        visible={showCancelModal}
        title="Cancel Order"
        message="Are you sure you want to cancel this order? This action cannot be undone."
        confirmText="Confirm"
        cancelText="Close"
        onConfirm={handleConfirmCancel}
        onCancel={handleCloseModal}
        loading={updating}
      />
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
  actionContainer: {
    marginTop: 20,
  },
  cancelButton: {
    marginTop: 0,
  },
});

const mapStateToProps = (state: RootState): StateProps => ({
  updating: state.bookings?.loading === true && state.bookings?.loadingAction === 'status',
});

const mapDispatchToProps: DispatchProps = {
  updateBookingStatus,
  setToastMessage,
};

export default connect(mapStateToProps, mapDispatchToProps)(OrderDetailsScreen);
