import firestore from '@react-native-firebase/firestore';
import { Calendar, DollarSign } from 'lucide-react-native';
import React, { useCallback, useEffect } from 'react';
import { ActivityIndicator, ScrollView, Switch, View } from 'react-native';
import { connect } from 'react-redux';
import { CustomHeader, PrimaryButton, RNText } from '../../../../components';
import { FirestoreCollection } from '../../../../constants/enums';
import { useTheme } from '../../../../contexts/theme-context';
import type { Booking, BookingStatus } from '../../../../data/models/domain';
import {
  fetchProviderBookings,
  updateBookingStatus,
} from '../../../../redux/slice/bookings/bookings-slice';
import { setToastMessage } from '../../../../redux/slice/common/toast-message-slice';
import {
  setProviderAvailability,
  setProviderAvailabilityFetched,
  setProviderAvailabilityLoading,
} from '../../../../redux/slice/provider-dashboard/provider-dashboard-slice';
import type { RootState } from '../../../../redux/store';
import { styles } from './styles';

const PROVIDERS_COLLECTION = FirestoreCollection.Providers;

interface StateProps {
  providerId: string | undefined;
  providerBookings: Booking[];
  bookingsLoading: boolean;
  statusUpdating: boolean;
  availability: boolean;
  availabilityLoading: boolean;
  availabilityFetched: boolean;
}

interface DispatchProps {
  fetchProviderBookings: () => void;
  updateBookingStatus: (arg: { bookingId: string; newStatus: BookingStatus }) => void;
  setToastMessage: (message: string) => void;
  setProviderAvailability: (v: boolean) => void;
  setProviderAvailabilityLoading: (v: boolean) => void;
  setProviderAvailabilityFetched: (v: boolean) => void;
}

type Props = StateProps & DispatchProps;

const ProviderDashboardScreen = ({
  providerId,
  providerBookings,
  bookingsLoading,
  statusUpdating,
  availability,
  availabilityLoading,
  availabilityFetched,
  fetchProviderBookings: fetchProviderBookingsProp,
  updateBookingStatus: updateBookingStatusProp,
  setToastMessage: setToastMessageProp,
  setProviderAvailability: setAvailability,
  setProviderAvailabilityLoading: setAvailabilityLoading,
  setProviderAvailabilityFetched: setAvailabilityFetched,
}: Props) => {
  const { theme } = useTheme();

  const loadBookings = useCallback(() => {
    fetchProviderBookingsProp();
  }, [fetchProviderBookingsProp]);

  useEffect(() => {
    loadBookings();
  }, [loadBookings]);

  useEffect(() => {
    if (!providerId?.trim()) {
      setAvailabilityFetched(true);
      return;
    }
    const docRef = firestore().collection(PROVIDERS_COLLECTION).doc(providerId.trim());
    docRef
      .get()
      .then(doc => {
        if (doc.exists) {
          const data = doc.data() as { availability?: boolean } | undefined;
          setAvailability(Boolean(data?.availability));
        }
        setAvailabilityFetched(true);
      })
      .catch(() => {
        setAvailabilityFetched(true);
      });
  }, [providerId, setAvailability, setAvailabilityFetched]);

  const onAvailabilityChange = useCallback(
    (value: boolean) => {
      if (!providerId?.trim()) return;
      setAvailabilityLoading(true);
      const docRef = firestore().collection(PROVIDERS_COLLECTION).doc(providerId.trim());
      docRef
        .update({ availability: value, updatedAt: new Date().toISOString() })
        .then(() => {
          setAvailability(value);
          setAvailabilityLoading(false);
        })
        .catch(e => {
          const msg = e instanceof Error ? e.message : 'Failed to update availability';
          setToastMessageProp(msg);
          setAvailabilityLoading(false);
        });
    },
    [providerId, setToastMessageProp, setAvailability, setAvailabilityLoading],
  );

  const handleUpdateStatus = useCallback(
    (bookingId: string, newStatus: BookingStatus) => {
      updateBookingStatusProp({ bookingId, newStatus });
    },
    [updateBookingStatusProp],
  );

  const completedCount = providerBookings.filter(b => b.status === 'completed').length;
  const showBookingsLoading = bookingsLoading && providerBookings.length === 0;

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <CustomHeader title="Dashboard" drawer />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {/* Welcome + Availability toggle */}
        <View
          style={[
            styles.welcomeCard,
            { backgroundColor: theme.surface, borderColor: theme.border },
          ]}>
          <View style={[styles.welcomeIconWrap, { backgroundColor: theme.primary + '18' }]}>
            <Calendar size={32} color={theme.primary} strokeWidth={2} />
          </View>
          <RNText style={[styles.welcomeTitle, { color: theme.text }]}>Welcome to FixIT</RNText>
          <RNText style={[styles.welcomeSubtitle, { color: theme.textTertiary }]}>
            Manage your services and bookings here.
          </RNText>
          <View style={styles.availabilityRow}>
            <RNText style={[styles.availabilityLabel, { color: theme.text }]}>
              Availability (online / offline)
            </RNText>
            {availabilityLoading ? (
              <ActivityIndicator size="small" color={theme.primary} />
            ) : (
              <Switch
                value={availability}
                onValueChange={onAvailabilityChange}
                disabled={!availabilityFetched}
                trackColor={{ false: theme.border, true: theme.primary + '99' }}
                thumbColor={availability ? theme.primary : theme.textTertiary}
              />
            )}
          </View>
        </View>

        {/* Earnings summary */}
        <View
          style={[
            styles.earningsCard,
            { backgroundColor: theme.surface, borderColor: theme.border },
          ]}>
          <DollarSign size={22} color={theme.primary} strokeWidth={2} />
          <RNText style={[styles.earningsLabel, { color: theme.textSecondary }]}>
            Completed bookings
          </RNText>
          <RNText style={[styles.earningsValue, { color: theme.text }]}>{completedCount}</RNText>
        </View>

        {/* Bookings list */}
        <RNText style={[styles.sectionTitle, { color: theme.text }]}>Your bookings</RNText>
        {showBookingsLoading ? (
          <View style={styles.centered}>
            <ActivityIndicator size="small" color={theme.primary} />
          </View>
        ) : providerBookings.length === 0 ? (
          <View
            style={[
              styles.emptyCard,
              { backgroundColor: theme.surface, borderColor: theme.border },
            ]}>
            <Calendar size={24} color={theme.textTertiary} strokeWidth={2} />
            <RNText style={[styles.emptyText, { color: theme.textTertiary }]}>
              No bookings yet
            </RNText>
          </View>
        ) : (
          <View style={styles.bookingList}>
            {providerBookings.map(b => (
              <View
                key={b.id}
                style={[
                  styles.bookingCard,
                  { backgroundColor: theme.surface, borderColor: theme.border },
                ]}>
                <RNText style={[styles.bookingStatus, { color: theme.primary }]}>{b.status}</RNText>
                <RNText style={[styles.bookingMeta, { color: theme.textSecondary }]}>
                  {b.startAt ? new Date(b.startAt).toLocaleDateString() : '—'}
                </RNText>
                <View style={styles.actionsRow}>
                  {b.status === 'pending' && (
                    <>
                      <PrimaryButton
                        title="Accept"
                        onPress={() => handleUpdateStatus(b.id, 'confirmed')}
                        style={styles.actionBtn}
                        textStyle={{ fontSize: 12 }}
                      />
                      <PrimaryButton
                        title="Reject"
                        onPress={() => handleUpdateStatus(b.id, 'cancelled')}
                        style={[styles.actionBtn, { backgroundColor: theme.textTertiary }]}
                        textStyle={{ fontSize: 12 }}
                      />
                    </>
                  )}
                  {b.status === 'confirmed' && (
                    <PrimaryButton
                      title="Start"
                      onPress={() => handleUpdateStatus(b.id, 'in_progress')}
                      style={styles.actionBtn}
                      textStyle={{ fontSize: 12 }}
                    />
                  )}
                  {(b.status === 'confirmed' || b.status === 'in_progress') && (
                    <PrimaryButton
                      title="Complete"
                      onPress={() => handleUpdateStatus(b.id, 'completed')}
                      style={styles.actionBtn}
                      textStyle={{ fontSize: 12 }}
                    />
                  )}
                </View>
              </View>
            ))}
          </View>
        )}

        {statusUpdating && (
          <View style={styles.inlineLoader}>
            <ActivityIndicator size="small" color={theme.primary} />
          </View>
        )}
      </ScrollView>
    </View>
  );
};

const mapStateToProps = (state: RootState): StateProps => ({
  providerId: state.auth?.currentUser?.id,
  providerBookings: state.bookings?.providerBookings ?? [],
  bookingsLoading: state.bookings?.loading === true && state.bookings?.loadingAction === 'provider',
  statusUpdating: state.bookings?.loading === true && state.bookings?.loadingAction === 'status',
  availability: state.providerDashboard?.availability ?? true,
  availabilityLoading: state.providerDashboard?.availabilityLoading ?? false,
  availabilityFetched: state.providerDashboard?.availabilityFetched ?? false,
});

const mapDispatchToProps: DispatchProps = {
  fetchProviderBookings,
  updateBookingStatus,
  setToastMessage,
  setProviderAvailability,
  setProviderAvailabilityLoading,
  setProviderAvailabilityFetched,
};

export default connect(mapStateToProps, mapDispatchToProps)(ProviderDashboardScreen);
