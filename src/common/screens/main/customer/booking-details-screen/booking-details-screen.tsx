/**
 * Booking Details: View full details of a booking for both customers and providers.
 */
import { FirestoreCollection } from '@constants/enums';
import firestore from '@react-native-firebase/firestore';
import type { RouteProp } from '@react-navigation/native';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Calendar, Clock, FileText, MapPin } from 'lucide-react-native';
import React, { useCallback, useEffect, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { connect } from 'react-redux';
import { CustomHeader, PrimaryButton, RNText } from '../../../../components';
import { fonts } from '../../../../constants';
import { useTheme } from '../../../../contexts/theme-context';
import type { Booking, BookingStatus } from '../../../../data/models/domain';
import { updateBookingStatus } from '../../../../redux/slice/bookings/bookings-slice';
import { setToastMessage } from '../../../../redux/slice/common/toast-message-slice';
import type { RootState } from '../../../../redux/store';
import type { MainNavParamList } from '../../../../routes/param-list';

interface StateProps {
  booking: Booking | null;
  userRole?: string;
  userId: string | undefined;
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

const BookingDetailsScreen = ({
  booking: bookingFromState,
  userRole,
  userId,
  updating,
  updateBookingStatus: updateStatus,
  setToastMessage: setToast,
}: Props) => {
  const { theme } = useTheme();
  const navigation = useNavigation<NativeStackNavigationProp<MainNavParamList>>();
  const route = useRoute<RouteProp<MainNavParamList, 'BookingDetails'>>();
  const { bookingId } = route.params;
  const [booking, setBooking] = useState<Booking | null>(bookingFromState);
  const [loading, setLoading] = useState(!bookingFromState);

  const isProvider = userRole === 'provider';
  const isOwner = booking
    ? isProvider
      ? booking.providerId === userId
      : booking.userId === userId
    : false;

  useEffect(() => {
    if (bookingId) {
      setLoading(true);
      const docRef = firestore().collection(FirestoreCollection.Bookings).doc(bookingId);
      const unsubscribe = docRef.onSnapshot(
        doc => {
          if (doc.exists) {
            const data = doc.data();
            const b: Booking = {
              id: doc.id,
              userId: data?.userId as string,
              providerId: data?.providerId as string,
              serviceId: data?.serviceId as string | undefined,
              status: data?.status as BookingStatus,
              startAt: (data?.startAt as string) || '',
              endAt: (data?.endAt as string) || '',
              notes: data?.notes as string | undefined,
              address: data?.address as string | undefined,
              createdAt: data?.createdAt as string | undefined,
              updatedAt: data?.updatedAt as string | undefined,
            };
            setBooking(b);
          } else {
            setBooking(null);
          }
          setLoading(false);
        },
        () => {
          setToast('Failed to load booking details');
          setLoading(false);
        },
      );
      return () => unsubscribe();
    } else {
      setLoading(false);
    }
  }, [bookingId, setToast]);

  const handleUpdateStatus = useCallback(
    (newStatus: BookingStatus) => {
      if (!booking) return;
      updateStatus({ bookingId: booking.id, newStatus });
    },
    [booking, updateStatus],
  );

  if (loading || !booking) {
    return (
      <View style={[localStyles.container, { backgroundColor: theme.background }]}>
        <CustomHeader title="Booking Details" isGoBack />
        <View style={[localStyles.centered, { backgroundColor: theme.background }]}>
          <RNText style={[localStyles.emptyText, { color: theme.textTertiary }]}>
            {loading ? 'Loading...' : 'Booking not found'}
          </RNText>
        </View>
      </View>
    );
  }

  const pill = getStatusPillColors(booking.status, theme);
  const hasAddress = Boolean(booking.address?.trim());
  const hasNotes = Boolean(booking.notes?.trim());

  const canAccept = isProvider && isOwner && booking.status === 'pending';
  const canReject = isProvider && isOwner && booking.status === 'pending';
  const canStart = isProvider && isOwner && booking.status === 'confirmed';
  const canComplete =
    isProvider && isOwner && (booking.status === 'confirmed' || booking.status === 'in_progress');
  
  // Customer can cancel pending or confirmed bookings
  const canCancel = !isProvider && isOwner && (booking.status === 'pending' || booking.status === 'confirmed');

  return (
    <View style={[localStyles.container, { backgroundColor: theme.background }]}>
      <CustomHeader title="Booking Details" isGoBack />
      <ScrollView
        style={localStyles.scroll}
        contentContainerStyle={localStyles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <View
          style={[localStyles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
          <View style={[localStyles.statusPill, { backgroundColor: pill.bg }]}>
            <RNText style={[localStyles.statusLabel, { color: pill.text }]}>
              {formatStatus(booking.status)}
            </RNText>
          </View>

          <View style={[localStyles.section, { borderColor: theme.border }]}>
            <RNText style={[localStyles.sectionTitle, { color: theme.text }]}>Date & time</RNText>
            <View style={localStyles.row}>
              <Calendar size={20} color={theme.textSecondary} strokeWidth={2} />
              <RNText style={[localStyles.label, { color: theme.textSecondary }]}>Start</RNText>
              <RNText style={[localStyles.value, { color: theme.text }]}>
                {formatDateTime(booking.startAt)}
              </RNText>
            </View>
            <View style={localStyles.row}>
              <Clock size={20} color={theme.textSecondary} strokeWidth={2} />
              <RNText style={[localStyles.label, { color: theme.textSecondary }]}>End</RNText>
              <RNText style={[localStyles.value, { color: theme.text }]}>
                {formatDateTime(booking.endAt)}
              </RNText>
            </View>
          </View>

          {hasAddress && (
            <View style={[localStyles.section, { borderColor: theme.border }]}>
              <RNText style={[localStyles.sectionTitle, { color: theme.text }]}>Address</RNText>
              <View style={localStyles.row}>
                <MapPin size={20} color={theme.textSecondary} strokeWidth={2} />
                <RNText style={[localStyles.addressValue, { color: theme.text }]}>
                  {booking.address}
                </RNText>
              </View>
            </View>
          )}

          {hasNotes && (
            <View style={[localStyles.section, { borderColor: theme.border }]}>
              <RNText style={[localStyles.sectionTitle, { color: theme.text }]}>Notes</RNText>
              <View style={localStyles.row}>
                <FileText size={20} color={theme.textSecondary} strokeWidth={2} />
                <RNText style={[localStyles.notesValue, { color: theme.text }]}>
                  {booking.notes}
                </RNText>
              </View>
            </View>
          )}

          {/* Action buttons for providers */}
          {isProvider && isOwner && (
            <View style={localStyles.actionsContainer}>
              {canAccept && (
                <PrimaryButton
                  title="Accept"
                  onPress={() => handleUpdateStatus('confirmed')}
                  disabled={updating}
                  loading={updating}
                  style={localStyles.actionButton}
                />
              )}
              {canReject && (
                <PrimaryButton
                  title="Reject"
                  onPress={() => handleUpdateStatus('cancelled')}
                  disabled={updating}
                  loading={updating}
                  style={[localStyles.actionButton, { backgroundColor: theme.textTertiary }]}
                />
              )}
              {canStart && (
                <PrimaryButton
                  title="Start Service"
                  onPress={() => handleUpdateStatus('in_progress')}
                  disabled={updating}
                  loading={updating}
                  style={localStyles.actionButton}
                />
              )}
              {canComplete && (
                <PrimaryButton
                  title="Complete"
                  onPress={() => handleUpdateStatus('completed')}
                  disabled={updating}
                  loading={updating}
                  style={localStyles.actionButton}
                />
              )}
            </View>
          )}

          {/* Action buttons for customers */}
          {!isProvider && isOwner && canCancel && (
            <View style={localStyles.actionsContainer}>
              <PrimaryButton
                title="Cancel Booking"
                onPress={() => handleUpdateStatus('cancelled')}
                disabled={updating}
                loading={updating}
                style={[localStyles.actionButton, { backgroundColor: theme.textTertiary }]}
              />
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
};

const mapStateToProps = (state: RootState): StateProps => {
  // Try to find booking in state (optional optimization)
  const allBookings = [
    ...(state.bookings?.customerRecentBookings ?? []),
    ...(state.bookings?.providerBookings ?? []),
  ];

  return {
    booking: null, // Will be fetched from Firestore using bookingId from route params
    userRole: state.auth?.currentUser?.role,
    userId: state.auth?.currentUser?.id,
    updating: state.bookings?.loading === true && state.bookings?.loadingAction === 'status',
  };
};

const mapDispatchToProps: DispatchProps = {
  updateBookingStatus,
  setToastMessage,
};

const localStyles = StyleSheet.create({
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
  actionsContainer: {
    marginTop: 16,
    gap: 12,
  },
  actionButton: {
    marginTop: 0,
  },
});

export default connect(mapStateToProps, mapDispatchToProps)(BookingDetailsScreen);
