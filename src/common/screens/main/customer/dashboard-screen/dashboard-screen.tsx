import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Calendar, LayoutDashboard } from 'lucide-react-native';
import React, { useCallback } from 'react';
import { ActivityIndicator, ScrollView, View } from 'react-native';
import { connect } from 'react-redux';
import { BookingCard, CustomHeader, RNText } from '../../../../components';
import { ScreenEnum } from '../../../../constants';
import { useTheme } from '../../../../contexts/theme-context';
import type { Booking, User } from '../../../../data/models/domain';
import {
  startCustomerBookingsListener,
  stopBookingListeners,
} from '../../../../redux/slice/bookings/bookings-slice';
import type { RootState } from '../../../../redux/store';
import type { MainNavParamList } from '../../../../routes/param-list';
import { styles } from './styles';

interface StateProps {
  currentUser?: User;
  customerRecentBookings: Booking[];
  bookingsLoading: boolean;
}

interface DispatchProps {
  startCustomerBookingsListener: () => void;
  stopBookingListeners: () => void;
}

type Props = StateProps & DispatchProps;

const CustomerDashboardScreen = ({
  currentUser,
  customerRecentBookings,
  bookingsLoading,
  startCustomerBookingsListener: startListener,
  stopBookingListeners: stopListeners,
}: Props) => {
  const { theme } = useTheme();
  const navigation = useNavigation<NativeStackNavigationProp<MainNavParamList>>();

  React.useEffect(() => {
    startListener();
    return () => {
      stopListeners();
    };
  }, [startListener, stopListeners]);

  const showBookingsLoading = bookingsLoading && customerRecentBookings.length === 0;

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <CustomHeader title="Dashboard" drawer />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {/* Welcome */}
        <View
          style={[
            styles.welcomeCard,
            { backgroundColor: theme.surface, borderColor: theme.border },
          ]}>
          <View style={[styles.welcomeIconWrap, { backgroundColor: theme.primary + '18' }]}>
            <LayoutDashboard size={32} color={theme.primary} strokeWidth={2} />
          </View>
          <RNText style={[styles.welcomeTitle, { color: theme.text }]}>
            {currentUser?.name ? `Welcome, ${currentUser.name}` : 'Welcome to FixIT'}
          </RNText>
          <RNText style={[styles.welcomeSubtitle, { color: theme.textTertiary }]}>
            Your home base. Go to Services tab to browse and book providers.
          </RNText>
        </View>

        {/* Recent bookings (last 5) */}
        <RNText style={[styles.sectionTitle, { color: theme.text }]}>Recent bookings</RNText>
        {showBookingsLoading ? (
          <View style={styles.centered}>
            <ActivityIndicator size="small" color={theme.primary} />
          </View>
        ) : customerRecentBookings.length === 0 ? (
          <View
            style={[
              styles.emptyCard,
              { backgroundColor: theme.surface, borderColor: theme.border },
            ]}>
            <Calendar size={24} color={theme.textTertiary} strokeWidth={2} />
            <RNText style={[styles.emptyText, { color: theme.textTertiary }]}>
              No recent bookings
            </RNText>
          </View>
        ) : (
          <View style={styles.bookingList}>
            {customerRecentBookings.map(b => (
              <BookingCard
                key={b.id}
                booking={b}
                onPress={() => navigation.navigate(ScreenEnum.OrderDetails, { booking: b })}
              />
            ))}
          </View>
        )}

        {bookingsLoading && customerRecentBookings.length > 0 && (
          <View style={styles.inlineLoader}>
            <ActivityIndicator size="small" color={theme.primary} />
          </View>
        )}
      </ScrollView>
    </View>
  );
};

const mapStateToProps = (state: RootState): StateProps => ({
  currentUser: state.auth?.currentUser,
  customerRecentBookings: state.bookings?.customerRecentBookings ?? [],
  bookingsLoading: state.bookings?.loading === true && state.bookings?.loadingAction === 'customer',
});

const mapDispatchToProps: DispatchProps = {
  startCustomerBookingsListener,
  stopBookingListeners,
};

export default connect(mapStateToProps, mapDispatchToProps)(CustomerDashboardScreen);
