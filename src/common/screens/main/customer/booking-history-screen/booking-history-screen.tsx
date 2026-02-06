/**
 * Booking History: Shows completed, confirmed, and cancelled bookings with filters.
 * Works for both customers and providers.
 */
import type { RouteProp } from '@react-navigation/native';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Calendar, Filter } from 'lucide-react-native';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { FlatList, StyleSheet, TouchableOpacity, View } from 'react-native';
import { connect } from 'react-redux';
import { BookingCard, CustomHeader, Placeholder, RNText } from '../../../../components';
import { fonts, ScreenEnum } from '../../../../constants';
import { useTheme } from '../../../../contexts/theme-context';
import type { Booking } from '../../../../data/models/domain';
import {
  startCustomerBookingsListener,
  startProviderBookingsListener,
  stopBookingListeners,
} from '../../../../redux/slice/bookings/bookings-slice';
import type { RootState } from '../../../../redux/store';
import type { MainNavParamList } from '../../../../routes/param-list';

interface StateProps {
  customerBookings: Booking[];
  providerBookings: Booking[];
  loading: boolean;
  userRole?: string;
}

interface DispatchProps {
  startCustomerBookingsListener: () => void;
  startProviderBookingsListener: () => void;
  stopBookingListeners: () => void;
}

type Props = StateProps & DispatchProps;

type FilterStatus = 'all' | 'completed' | 'confirmed' | 'cancelled';

const BookingHistoryScreen = ({
  customerBookings,
  providerBookings,
  loading,
  userRole,
  startCustomerBookingsListener: startCustomer,
  startProviderBookingsListener: startProvider,
  stopBookingListeners: stopListeners,
}: Props) => {
  const { theme } = useTheme();
  const navigation = useNavigation<NativeStackNavigationProp<MainNavParamList>>();
  const route = useRoute<RouteProp<MainNavParamList, 'BookingHistory'>>();
  const [filter, setFilter] = useState<FilterStatus>('all');

  const isProvider = userRole === 'provider';

  useEffect(() => {
    if (isProvider) {
      startProvider();
    } else {
      startCustomer();
    }
    return () => {
      stopListeners();
    };
  }, [isProvider, startProvider, startCustomer, stopListeners]);

  const allBookings = isProvider ? providerBookings : customerBookings;

  const filteredBookings = useMemo(() => {
    if (filter === 'all') {
      return allBookings.filter(
        b => b.status === 'completed' || b.status === 'confirmed' || b.status === 'cancelled',
      );
    }
    return allBookings.filter(b => {
      if (filter === 'completed') return b.status === 'completed';
      if (filter === 'confirmed') return b.status === 'confirmed';
      if (filter === 'cancelled') return b.status === 'cancelled';
      return false;
    });
  }, [allBookings, filter]);

  const onBookingPress = useCallback(
    (booking: Booking) => {
      navigation.navigate(ScreenEnum.BookingDetails, { bookingId: booking.id });
    },
    [navigation],
  );

  const filterOptions: { label: string; value: FilterStatus }[] = [
    { label: 'All', value: 'all' },
    { label: 'Completed', value: 'completed' },
    { label: 'Confirmed', value: 'confirmed' },
    { label: 'Cancelled', value: 'cancelled' },
  ];

  if (loading && filteredBookings.length === 0) {
    return (
      <View style={[localStyles.container, { backgroundColor: theme.background }]}>
        <CustomHeader title="Booking History" isGoBack />
        <Placeholder loading variant={isProvider ? 'providers' : 'services'} count={5} />
      </View>
    );
  }

  return (
    <View style={[localStyles.container, { backgroundColor: theme.background }]}>
      <CustomHeader title="Booking History" isGoBack />

      {/* Filter buttons */}
      <View style={localStyles.filterContainer}>
        <Filter size={18} color={theme.textSecondary} strokeWidth={2} />
        <View style={localStyles.filterRow}>
          {filterOptions.map(option => (
            <TouchableOpacity
              key={option.value}
              onPress={() => setFilter(option.value)}
              style={[
                localStyles.filterButton,
                {
                  backgroundColor: filter === option.value ? theme.primary : theme.surface,
                  borderColor: filter === option.value ? theme.primary : theme.border,
                },
              ]}>
              <RNText
                style={[
                  localStyles.filterText,
                  {
                    color: filter === option.value ? '#FFFFFF' : theme.text,
                    fontFamily:
                      filter === option.value ? fonts.MONASANS_SEMIBOLD : fonts.MONASANS_MEDIUM,
                  },
                ]}>
                {option.label}
              </RNText>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {loading && (
        <Placeholder loading variant={isProvider ? 'providers' : 'services'} inline count={1} />
      )}

      {filteredBookings.length === 0 ? (
        <View
          style={[
            localStyles.emptyCard,
            { backgroundColor: theme.surface, borderColor: theme.border },
          ]}>
          <Calendar size={32} color={theme.textTertiary} strokeWidth={2} />
          <RNText style={[localStyles.emptyText, { color: theme.textTertiary }]}>
            No {filter !== 'all' ? filter : 'history'} bookings
          </RNText>
        </View>
      ) : (
        <FlatList
          data={filteredBookings}
          keyExtractor={item => item.id}
          contentContainerStyle={localStyles.listContent}
          renderItem={({ item }) => (
            <BookingCard booking={item} onPress={() => onBookingPress(item)} />
          )}
        />
      )}
    </View>
  );
};

const mapStateToProps = (state: RootState): StateProps => ({
  customerBookings: state.bookings?.customerRecentBookings ?? [],
  providerBookings: state.bookings?.providerBookings ?? [],
  loading:
    state.bookings?.loading === true &&
    (state.bookings?.loadingAction === 'customer' || state.bookings?.loadingAction === 'provider'),
  userRole: state.auth?.currentUser?.role,
});

const mapDispatchToProps: DispatchProps = {
  startCustomerBookingsListener,
  startProviderBookingsListener,
  stopBookingListeners,
};

const localStyles = StyleSheet.create({
  container: { flex: 1 },
  filterContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 8,
    gap: 12,
  },
  filterRow: {
    flex: 1,
    flexDirection: 'row',
    gap: 8,
  },
  filterButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
  },
  filterText: {
    fontSize: 12,
  },
  listContent: { padding: 20, paddingTop: 8, paddingBottom: 32 },
  emptyCard: {
    flex: 1,
    margin: 20,
    borderRadius: 16,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: { marginTop: 12, fontSize: 15, fontFamily: fonts.MONASANS_MEDIUM },
});

export default connect(mapStateToProps, mapDispatchToProps)(BookingHistoryScreen);
