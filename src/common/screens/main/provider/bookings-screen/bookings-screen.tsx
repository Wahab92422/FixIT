/**
 * Provider Bookings: Shows all bookings for providers with actions (Accept, Reject, Start, Complete).
 */
import firestore from '@react-native-firebase/firestore';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Calendar, Clock, MapPin, User } from 'lucide-react-native';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { FlatList, Platform, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { connect } from 'react-redux';
import { CustomHeader, Placeholder, PrimaryButton, RNText } from '../../../../components';
import { colors, ScreenEnum } from '../../../../constants';
import { useTheme } from '../../../../contexts/theme-context';
import type { Booking, BookingStatus } from '../../../../data/models/domain';
import {
  startProviderBookingsListener,
  stopBookingListeners,
  updateBookingStatus,
} from '../../../../redux/slice/bookings/bookings-slice';
import type { RootState } from '../../../../redux/store';
import type { MainNavParamList } from '../../../../routes/param-list';
import { fonts } from '../../../../constants';

interface StateProps {
  providerBookings: Booking[];
  loading: boolean;
  statusUpdating: boolean;
}

interface DispatchProps {
  startProviderBookingsListener: () => void;
  stopBookingListeners: () => void;
  updateBookingStatus: (arg: { bookingId: string; newStatus: BookingStatus }) => void;
}

type Props = StateProps & DispatchProps;

type FilterTab = 'all' | 'pending' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled';

const ProviderBookingsScreen = ({
  providerBookings,
  loading,
  statusUpdating,
  startProviderBookingsListener: startListener,
  stopBookingListeners: stopListeners,
  updateBookingStatus: updateStatus,
}: Props) => {
  const { theme } = useTheme();
  const navigation = useNavigation<NativeStackNavigationProp<MainNavParamList>>();
  const [activeFilter, setActiveFilter] = useState<FilterTab>('all');
  const [customerNames, setCustomerNames] = useState<Record<string, string>>({});

  useEffect(() => {
    startListener();
    return () => {
      stopListeners();
    };
  }, [startListener, stopListeners]);

  // Fetch customer names for bookings
  useEffect(() => {
    const bookings = providerBookings || [];
    const userIds = [...new Set(bookings.map(b => b.userId).filter(Boolean))];

    setCustomerNames(prev => {
      const namesToFetch = userIds.filter(userId => !prev[userId]);
      if (namesToFetch.length === 0) return prev;

      const fetchNames = async () => {
        const names: Record<string, string> = {};
        const promises = namesToFetch.map(async userId => {
          try {
            const doc = await firestore().collection('customers').doc(userId).get();
            if (doc.exists) {
              const data = doc.data();
              const fullName = data?.fullName || 'Unknown Customer';
              names[userId] = fullName;
            } else {
              names[userId] = 'Unknown Customer';
            }
          } catch (e) {
            names[userId] = 'Unknown Customer';
          }
        });

        await Promise.all(promises);
        setCustomerNames(current => ({ ...current, ...names }));
      };

      fetchNames();
      return prev;
    });
  }, [providerBookings]);

  // Filter bookings based on active tab
  const filteredBookings = useMemo(() => {
    const bookings = providerBookings || [];
    if (activeFilter === 'all') return bookings;
    return bookings.filter(b => b.status === activeFilter);
  }, [providerBookings, activeFilter]);

  const handleUpdateStatus = useCallback(
    (bookingId: string, newStatus: BookingStatus) => {
      updateStatus({ bookingId, newStatus });
    },
    [updateStatus],
  );

  const onBookingPress = useCallback(
    (booking: Booking) => {
      navigation.navigate(ScreenEnum.BookingDetails, { bookingId: booking.id });
    },
    [navigation],
  );

  const filterTabs: { key: FilterTab; label: string }[] = [
    { key: 'all', label: 'All' },
    { key: 'pending', label: 'Pending' },
    { key: 'confirmed', label: 'Accepted' },
    { key: 'in_progress', label: 'In Progress' },
    { key: 'completed', label: 'Completed' },
    { key: 'cancelled', label: 'Cancelled' },
  ];

  const formatStatus = (status: BookingStatus): string => {
    return status.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
  };

  const formatDate = (iso: string): string => {
    if (!iso) return '—';
    const d = new Date(iso);
    return d.toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const formatTime = (iso: string): string => {
    if (!iso) return '—';
    const d = new Date(iso);
    return d.toLocaleTimeString(undefined, {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getStatusColors = (status: BookingStatus) => {
    switch (status) {
      case 'pending':
        return { bg: theme.primary + '22', text: theme.primary, border: theme.primary + '44' };
      case 'confirmed':
        return { bg: theme.primary + '28', text: theme.primary, border: theme.primary + '66' };
      case 'in_progress':
        return { bg: theme.primary + '28', text: theme.primary, border: theme.primary + '66' };
      case 'completed':
        return { bg: theme.primary + '18', text: theme.primary, border: theme.primary + '44' };
      case 'cancelled':
        return {
          bg: theme.textTertiary + '18',
          text: theme.textTertiary,
          border: theme.textTertiary + '44',
        };
      default:
        return { bg: theme.primary + '18', text: theme.primary, border: theme.primary + '44' };
    }
  };

  const renderBookingItem = useCallback(
    ({ item: booking }: { item: Booking }) => {
      const statusColors = getStatusColors(booking.status);
      const hasAddress = Boolean(booking.address?.trim());
      const customerName = customerNames[booking.userId] || 'Loading...';

      return (
        <Pressable
          onPress={() => onBookingPress(booking)}
          style={({ pressed }) => [
            localStyles.bookingCard,
            {
              backgroundColor: theme.surface,
              borderColor: statusColors.border,
              opacity: pressed ? 0.85 : 1,
            },
          ]}>
          {/* Customer Name & Status */}
          <View style={localStyles.cardHeader}>
            <View style={localStyles.customerRow}>
              <User size={16} color={theme.primary} strokeWidth={2} />
              <RNText style={[localStyles.customerName, { color: theme.text }]} numberOfLines={1}>
                {customerName}
              </RNText>
            </View>
            <View style={[localStyles.statusBadge, { backgroundColor: statusColors.bg }]}>
              <RNText style={[localStyles.statusText, { color: statusColors.text }]}>
                {formatStatus(booking.status)}
              </RNText>
            </View>
          </View>

          {/* Date & Time */}
          <View style={localStyles.dateTimeRow}>
            <View style={localStyles.dateTimeItem}>
              <Calendar size={14} color={theme.textSecondary} strokeWidth={2} />
              <RNText style={[localStyles.dateTimeText, { color: theme.textSecondary }]}>
                {formatDate(booking.startAt)}
              </RNText>
            </View>
            <View style={localStyles.dateTimeItem}>
              <Clock size={14} color={theme.textSecondary} strokeWidth={2} />
              <RNText style={[localStyles.dateTimeText, { color: theme.textSecondary }]}>
                {formatTime(booking.startAt)}
              </RNText>
            </View>
          </View>

          {/* Location */}
          {hasAddress && (
            <View style={localStyles.locationRow}>
              <MapPin size={14} color={theme.textTertiary} strokeWidth={2} />
              <RNText
                style={[localStyles.locationText, { color: theme.textTertiary }]}
                numberOfLines={2}>
                {booking.address}
              </RNText>
            </View>
          )}

          {/* Actions */}
          <View style={localStyles.actionsRow}>
            {booking.status === 'pending' && (
              <>
                <PrimaryButton
                  title="Accept"
                  onPress={() => handleUpdateStatus(booking.id, 'confirmed')}
                  disabled={statusUpdating}
                  loading={statusUpdating}
                  style={[localStyles.actionBtn, localStyles.acceptBtn]}
                  textStyle={localStyles.actionBtnText}
                />
                <PrimaryButton
                  title="Reject"
                  onPress={() => handleUpdateStatus(booking.id, 'cancelled')}
                  disabled={statusUpdating}
                  loading={statusUpdating}
                  style={[localStyles.actionBtn, { backgroundColor: theme.textTertiary }]}
                  textStyle={localStyles.actionBtnText}
                />
              </>
            )}
            {booking.status === 'confirmed' && (
              <PrimaryButton
                title="Start Service"
                onPress={() => handleUpdateStatus(booking.id, 'in_progress')}
                disabled={statusUpdating}
                loading={statusUpdating}
                style={[localStyles.actionBtn, localStyles.acceptBtn]}
                textStyle={localStyles.actionBtnText}
              />
            )}
            {(booking.status === 'confirmed' || booking.status === 'in_progress') && (
              <PrimaryButton
                title="Complete"
                onPress={() => handleUpdateStatus(booking.id, 'completed')}
                disabled={statusUpdating}
                loading={statusUpdating}
                style={[localStyles.actionBtn, localStyles.acceptBtn]}
                textStyle={localStyles.actionBtnText}
              />
            )}
          </View>
        </Pressable>
      );
    },
    [theme, statusUpdating, handleUpdateStatus, onBookingPress, customerNames],
  );

  const renderFilterTabs = () => {
    const bookings = providerBookings || [];
    return (
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={localStyles.tabsContainer}
        style={[
          localStyles.tabsScroll,
          { backgroundColor: theme.background, borderBottomColor: theme.border },
        ]}>
        {filterTabs.map(tab => {
          const isActive = activeFilter === tab.key;
          const count =
            tab.key === 'all' ? bookings.length : bookings.filter(b => b.status === tab.key).length;

          return (
            <Pressable
              key={tab.key}
              onPress={() => setActiveFilter(tab.key)}
              style={[
                localStyles.tab,
                {
                  backgroundColor: isActive ? theme.primary : theme.surface,
                  borderColor: isActive ? theme.primary : theme.border,
                },
              ]}>
              <RNText
                style={[
                  localStyles.tabText,
                  {
                    color: isActive ? theme.white : theme.text,
                    fontFamily: isActive ? fonts.MONASANS_SEMIBOLD : fonts.MONASANS_MEDIUM,
                  },
                ]}>
                {tab.label}
              </RNText>
              {count > 0 && (
                <View
                  style={[
                    localStyles.tabBadge,
                    {
                      backgroundColor: isActive ? theme.white + '22' : theme.primary + '22',
                    },
                  ]}>
                  <RNText
                    style={[
                      localStyles.tabBadgeText,
                      {
                        color: isActive ? theme.white : theme.primary,
                      },
                    ]}>
                    {count}
                  </RNText>
                </View>
              )}
            </Pressable>
          );
        })}
      </ScrollView>
    );
  };

  if (loading && (!providerBookings || providerBookings.length === 0)) {
    return (
      <View style={[localStyles.container, { backgroundColor: theme.background }]}>
        <CustomHeader title="Bookings" drawer />
        <Placeholder loading variant="providers" count={5} />
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: theme.background }}>
      <View style={[localStyles.container, { backgroundColor: theme.background }]}>
        <CustomHeader title="Bookings" drawer />
        {renderFilterTabs()}
        {loading && filteredBookings.length === 0 && (
          <Placeholder loading variant="providers" inline count={1} />
        )}
        {!filteredBookings || filteredBookings.length === 0 ? (
          <View
            style={[
              localStyles.emptyCard,
              { backgroundColor: theme.surface, borderColor: theme.border },
            ]}>
            <Calendar size={40} color={theme.textTertiary} strokeWidth={2} />
            <RNText style={[localStyles.emptyText, { color: theme.textTertiary }]}>
              {activeFilter === 'all'
                ? 'No bookings yet'
                : `No ${filterTabs
                    .find(t => t.key === activeFilter)
                    ?.label.toLowerCase()} bookings`}
            </RNText>
          </View>
        ) : (
          <FlatList
            data={filteredBookings}
            keyExtractor={item => item.id}
            contentContainerStyle={localStyles.listContent}
            renderItem={renderBookingItem}
            showsVerticalScrollIndicator={false}
          />
        )}
      </View>
    </View>
  );
};

const mapStateToProps = (state: RootState): StateProps => ({
  providerBookings: state.bookings?.providerBookings ?? [],
  loading: state.bookings?.loading === true && state.bookings?.loadingAction === 'provider',
  statusUpdating: state.bookings?.loading === true && state.bookings?.loadingAction === 'status',
});

const mapDispatchToProps: DispatchProps = {
  startProviderBookingsListener,
  stopBookingListeners,
  updateBookingStatus,
};

const localStyles = StyleSheet.create({
  container: { backgroundColor: colors.background },
  tabsScroll: {
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  tabsContainer: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    gap: 8,
  },
  tab: {
    height: 40,
    justifyContent: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginRight: 8,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
      },
      android: { elevation: 1 },
    }),
  },
  tabText: {
    fontSize: 13,
  },
  tabBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 10,
    minWidth: 20,
    alignItems: 'center',
  },
  tabBadgeText: {
    fontSize: 11,
    fontFamily: fonts.MONASANS_SEMIBOLD,
  },
  listContent: { paddingTop: 8, paddingHorizontal: 16, paddingBottom: 32 },
  bookingCard: {
    borderRadius: 16,
    borderWidth: 1.5,
    padding: 16,
    marginBottom: 16,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.06,
        shadowRadius: 8,
      },
      android: { elevation: 3 },
    }),
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  customerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  customerName: {
    fontSize: 16,
    fontFamily: fonts.MONASANS_SEMIBOLD,
    flex: 1,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    fontFamily: fonts.MONASANS_SEMIBOLD,
    textTransform: 'capitalize',
  },
  dateTimeRow: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 12,
  },
  dateTimeItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  dateTimeText: {
    fontSize: 13,
    fontFamily: fonts.MONASANS_MEDIUM,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    marginBottom: 12,
  },
  locationText: {
    flex: 1,
    fontSize: 13,
    fontFamily: fonts.MONASANS_REGULAR,
    lineHeight: 18,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: 'rgba(0,0,0,0.08)',
  },
  actionBtn: {
    flex: 1,
    minWidth: 100,
    marginTop: 0,
    paddingVertical: 10,
  },
  acceptBtn: {
    // Will use primary color from theme
  },
  actionBtnText: {
    fontSize: 13,
    fontFamily: fonts.MONASANS_SEMIBOLD,
  },
  emptyCard: {
    flex: 1,
    margin: 20,
    borderRadius: 16,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    marginTop: 16,
    fontSize: 15,
    fontFamily: fonts.MONASANS_MEDIUM,
    textAlign: 'center',
  },
});

export default connect(mapStateToProps, mapDispatchToProps)(ProviderBookingsScreen);
