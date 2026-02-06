/**
 * Provider Booking Requests: Shows only pending booking requests for providers.
 */
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Clock } from 'lucide-react-native';
import React, { useCallback, useEffect } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { connect } from 'react-redux';
import { BookingCard, CustomHeader, Placeholder, RNText } from '../../../../components';
import { fonts, ScreenEnum } from '../../../../constants';
import { useTheme } from '../../../../contexts/theme-context';
import type { Booking } from '../../../../data/models/domain';
import {
  startProviderBookingsListener,
  stopBookingListeners,
} from '../../../../redux/slice/bookings/bookings-slice';
import type { RootState } from '../../../../redux/store';
import type { MainNavParamList } from '../../../../routes/param-list';

interface StateProps {
  providerBookings: Booking[];
  loading: boolean;
}

interface DispatchProps {
  startProviderBookingsListener: () => void;
  stopBookingListeners: () => void;
}

type Props = StateProps & DispatchProps;

const ProviderBookingRequestsScreen = ({
  providerBookings,
  loading,
  startProviderBookingsListener: startListener,
  stopBookingListeners: stopListeners,
}: Props) => {
  const { theme } = useTheme();
  const navigation = useNavigation<NativeStackNavigationProp<MainNavParamList>>();

  useEffect(() => {
    startListener();
    return () => {
      stopListeners();
    };
  }, [startListener, stopListeners]);

  const pendingBookings = providerBookings.filter(b => b.status === 'pending');

  const onBookingPress = useCallback(
    (booking: Booking) => {
      navigation.navigate(ScreenEnum.BookingDetails, { bookingId: booking.id });
    },
    [navigation],
  );

  if (loading && pendingBookings.length === 0) {
    return (
      <View style={[localStyles.container, { backgroundColor: theme.background }]}>
        <CustomHeader title="Booking Requests" isGoBack />
        <Placeholder loading variant="providers" count={5} />
      </View>
    );
  }

  if (pendingBookings.length === 0) {
    return (
      <View style={[localStyles.container, { backgroundColor: theme.background }]}>
        <CustomHeader title="Booking Requests" isGoBack />
        <View
          style={[
            localStyles.emptyCard,
            { backgroundColor: theme.surface, borderColor: theme.border },
          ]}>
          <Clock size={32} color={theme.textTertiary} strokeWidth={2} />
          <RNText style={[localStyles.emptyText, { color: theme.textTertiary }]}>
            No pending requests
          </RNText>
        </View>
      </View>
    );
  }

  return (
    <View style={[localStyles.container, { backgroundColor: theme.background }]}>
      <CustomHeader title="Booking Requests" isGoBack />
      {loading && <Placeholder loading variant="providers" inline count={1} />}
      <FlatList
        data={pendingBookings}
        keyExtractor={item => item.id}
        contentContainerStyle={localStyles.listContent}
        renderItem={({ item }) => (
          <BookingCard booking={item} onPress={() => onBookingPress(item)} />
        )}
      />
    </View>
  );
};

const mapStateToProps = (state: RootState): StateProps => ({
  providerBookings: state.bookings?.providerBookings ?? [],
  loading: state.bookings?.loading === true && state.bookings?.loadingAction === 'provider',
});

const mapDispatchToProps: DispatchProps = {
  startProviderBookingsListener,
  stopBookingListeners,
};

const localStyles = StyleSheet.create({
  container: { flex: 1 },
  listContent: { padding: 20, paddingBottom: 32 },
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

export default connect(mapStateToProps, mapDispatchToProps)(ProviderBookingRequestsScreen);
