import firestore from '@react-native-firebase/firestore';
import { Calendar, CheckCircle, Clock, XCircle } from 'lucide-react-native';
import React, { useCallback, useEffect, useMemo } from 'react';
import { ActivityIndicator, ScrollView, Switch, View } from 'react-native';
import { connect } from 'react-redux';
import { BookingCard, CustomHeader, RNText } from '../../../../components';
import { FirestoreCollection, ScreenEnum } from '../../../../constants/enums';
import { useTheme } from '../../../../contexts/theme-context';
import type { Booking } from '../../../../data/models/domain';
import {
  startProviderBookingsListener,
  stopBookingListeners,
} from '../../../../redux/slice/bookings/bookings-slice';
import { setToastMessage } from '../../../../redux/slice/common/toast-message-slice';
import {
  setProviderAvailability,
  setProviderAvailabilityFetched,
  setProviderAvailabilityLoading,
} from '../../../../redux/slice/provider-dashboard/provider-dashboard-slice';
import type { RootState } from '../../../../redux/store';
import type { MainNavParamList } from '../../../../routes/param-list';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { styles } from './styles';

const PROVIDERS_COLLECTION = FirestoreCollection.Providers;

interface StateProps {
  providerId: string | undefined;
  providerBookings: Booking[];
  bookingsLoading: boolean;
  availability: boolean;
  availabilityLoading: boolean;
  availabilityFetched: boolean;
}

interface DispatchProps {
  startProviderBookingsListener: () => void;
  stopBookingListeners: () => void;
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
  availability,
  availabilityLoading,
  availabilityFetched,
  startProviderBookingsListener: startListener,
  stopBookingListeners: stopListeners,
  setToastMessage: setToastMessageProp,
  setProviderAvailability: setAvailability,
  setProviderAvailabilityLoading: setAvailabilityLoading,
  setProviderAvailabilityFetched: setAvailabilityFetched,
}: Props) => {
  const { theme } = useTheme();
  const navigation = useNavigation<NativeStackNavigationProp<MainNavParamList>>();

  useEffect(() => {
    startListener();
    return () => {
      stopListeners();
    };
  }, [startListener, stopListeners]);

  useEffect(() => {
    if (!providerId?.trim()) {
      setAvailabilityFetched(true);
      return;
    }
    const docRef = firestore().collection(PROVIDERS_COLLECTION).doc(providerId.trim());
    
    // Real-time listener for provider availability
    const unsubscribe = docRef.onSnapshot(
      doc => {
        if (doc.exists) {
          const data = doc.data() as { availability?: boolean } | undefined;
          setAvailability(Boolean(data?.availability));
        }
        setAvailabilityFetched(true);
      },
      () => {
        setAvailabilityFetched(true);
      },
    );

    return () => unsubscribe();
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

  // Calculate booking statistics
  const stats = useMemo(() => {
    const completed = providerBookings.filter(b => b.status === 'completed').length;
    const confirmed = providerBookings.filter(b => b.status === 'confirmed').length;
    const cancelled = providerBookings.filter(b => b.status === 'cancelled').length;
    const pending = providerBookings.filter(b => b.status === 'pending').length;
    const inProgress = providerBookings.find(b => b.status === 'in_progress');
    return { completed, confirmed, cancelled, pending, inProgress };
  }, [providerBookings]);

  const onBookingPress = useCallback(
    (booking: Booking) => {
      navigation.navigate(ScreenEnum.BookingDetails, { bookingId: booking.id });
    },
    [navigation],
  );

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
            Manage your availability and view your bookings.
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

        {/* Booking Statistics */}
        <RNText style={[styles.sectionTitle, { color: theme.text }]}>Booking Statistics</RNText>
        <View style={styles.statsGrid}>
          <View
            style={[
              styles.statCard,
              { backgroundColor: theme.surface, borderColor: theme.border },
            ]}>
            <View style={[styles.statIconWrap, { backgroundColor: theme.primary + '18' }]}>
              <CheckCircle size={20} color={theme.primary} strokeWidth={2} />
            </View>
            <RNText style={[styles.statValue, { color: theme.text }]}>{stats.completed}</RNText>
            <RNText style={[styles.statLabel, { color: theme.textSecondary }]}>Completed</RNText>
          </View>

          <View
            style={[
              styles.statCard,
              { backgroundColor: theme.surface, borderColor: theme.border },
            ]}>
            <View style={[styles.statIconWrap, { backgroundColor: theme.primary + '18' }]}>
              <CheckCircle size={20} color={theme.primary} strokeWidth={2} />
            </View>
            <RNText style={[styles.statValue, { color: theme.text }]}>{stats.confirmed}</RNText>
            <RNText style={[styles.statLabel, { color: theme.textSecondary }]}>Accepted</RNText>
          </View>

          <View
            style={[
              styles.statCard,
              { backgroundColor: theme.surface, borderColor: theme.border },
            ]}>
            <View style={[styles.statIconWrap, { backgroundColor: theme.primary + '22' }]}>
              <Clock size={20} color={theme.primary} strokeWidth={2} />
            </View>
            <RNText style={[styles.statValue, { color: theme.text }]}>{stats.pending}</RNText>
            <RNText style={[styles.statLabel, { color: theme.textSecondary }]}>Pending</RNText>
          </View>

          <View
            style={[
              styles.statCard,
              { backgroundColor: theme.surface, borderColor: theme.border },
            ]}>
            <View style={[styles.statIconWrap, { backgroundColor: theme.textTertiary + '18' }]}>
              <XCircle size={20} color={theme.textTertiary} strokeWidth={2} />
            </View>
            <RNText style={[styles.statValue, { color: theme.text }]}>{stats.cancelled}</RNText>
            <RNText style={[styles.statLabel, { color: theme.textSecondary }]}>
              Cancelled/Rejected
            </RNText>
          </View>
        </View>

        {/* In Progress Booking */}
        {stats.inProgress && (
          <>
            <RNText style={[styles.sectionTitle, { color: theme.text, marginTop: 8 }]}>
              Active Booking
            </RNText>
            <BookingCard
              booking={stats.inProgress}
              onPress={() => onBookingPress(stats.inProgress!)}
            />
          </>
        )}

        {bookingsLoading && providerBookings.length === 0 && (
          <View style={styles.centered}>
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
  availability: state.providerDashboard?.availability ?? true,
  availabilityLoading: state.providerDashboard?.availabilityLoading ?? false,
  availabilityFetched: state.providerDashboard?.availabilityFetched ?? false,
});

const mapDispatchToProps: DispatchProps = {
  startProviderBookingsListener,
  stopBookingListeners,
  setToastMessage,
  setProviderAvailability,
  setProviderAvailabilityLoading,
  setProviderAvailabilityFetched,
};

export default connect(mapStateToProps, mapDispatchToProps)(ProviderDashboardScreen);
