/**
 * Booking Request: minimal form to create a booking. State from Redux (bookingRequest slice).
 */
import type { RouteProp } from '@react-navigation/native';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React, { useCallback, useEffect } from 'react';
import { ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { connect } from 'react-redux';
import { CustomHeader, PrimaryButton, RNText } from '../../../../components';
import { fonts } from '../../../../constants';
import { useTheme } from '../../../../contexts/theme-context';
import {
  resetBookingRequest,
  setBookingRequestAddress,
  setBookingRequestNotes,
  setBookingRequestSubmitting,
} from '../../../../redux/slice/booking-request/booking-request-slice';
import { setToastMessage } from '../../../../redux/slice/common/toast-message-slice';
import type { RootState } from '../../../../redux/store';
import type { MainNavParamList } from '../../../../routes/param-list';
import { createBooking } from '../../../../services/booking-firestore-service';

interface StateProps {
  userId: string | undefined;
  notes: string;
  address: string;
  submitting: boolean;
}

interface DispatchProps {
  setBookingRequestNotes: (notes: string) => void;
  setBookingRequestAddress: (address: string) => void;
  setBookingRequestSubmitting: (v: boolean) => void;
  resetBookingRequest: () => void;
  setToastMessage: (msg: string) => void;
}

type Props = StateProps & DispatchProps;

const BookingRequestScreen = ({
  userId,
  notes,
  address,
  submitting,
  setBookingRequestNotes: setNotes,
  setBookingRequestAddress: setAddress,
  setBookingRequestSubmitting: setSubmitting,
  resetBookingRequest: reset,
  setToastMessage: setToast,
}: Props) => {
  const { theme } = useTheme();
  const navigation = useNavigation<NativeStackNavigationProp<MainNavParamList>>();
  const route = useRoute<RouteProp<MainNavParamList, 'BookingRequest'>>();
  const { providerId, serviceId } = route.params;

  useEffect(() => {
    return () => {
      reset();
    };
  }, [reset]);

  const onSubmit = useCallback(async () => {
    if (!userId?.trim() || !providerId?.trim()) return;
    setSubmitting(true);
    const now = new Date().toISOString();
    try {
      await createBooking({
        userId: userId.trim(),
        providerId: providerId.trim(),
        serviceId: serviceId?.trim(),
        startAt: now,
        endAt: now,
        notes: notes.trim() || '',
        address: address.trim() || '',
      });
      setToast('Booking request sent');
      navigation.goBack();
      navigation.goBack();
      navigation.goBack();
      navigation.goBack();
    } catch (e) {
      setToast(e instanceof Error ? e.message : 'Failed to create booking');
    } finally {
      setSubmitting(false);
    }
  }, [userId, providerId, serviceId, notes, address, navigation, setToast, setSubmitting]);

  return (
    <View style={[localStyles.container, { backgroundColor: theme.background }]}>
      <CustomHeader title="Book provider" isGoBack />
      <ScrollView
        style={localStyles.scroll}
        contentContainerStyle={localStyles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        <RNText style={[localStyles.label, { color: theme.textSecondary }]}>
          Complete address
        </RNText>
        <TextInput
          style={[
            localStyles.input,
            localStyles.addressInput,
            { backgroundColor: theme.surface, borderColor: theme.border, color: theme.text },
          ]}
          placeholder="Street, city, postal code..."
          placeholderTextColor={theme.textTertiary}
          value={address}
          onChangeText={setAddress}
        />
        <RNText style={[localStyles.label, { color: theme.textSecondary }]}>
          Add notes (optional)
        </RNText>
        <TextInput
          style={[
            localStyles.input,
            { backgroundColor: theme.surface, borderColor: theme.border, color: theme.text },
          ]}
          placeholder="Notes for the provider..."
          placeholderTextColor={theme.textTertiary}
          value={notes}
          onChangeText={setNotes}
          multiline
          numberOfLines={4}
        />
        <PrimaryButton
          title={submitting ? 'Sending...' : 'Confirm booking'}
          onPress={onSubmit}
          disabled={submitting || !userId}
          loading={submitting}
          style={localStyles.btn}
        />
      </ScrollView>
    </View>
  );
};

const mapStateToProps = (state: RootState): StateProps => ({
  userId: state.auth?.currentUser?.id,
  notes: state.bookingRequest?.notes ?? '',
  address: state.bookingRequest?.address ?? '',
  submitting: state.bookingRequest?.submitting ?? false,
});

const mapDispatchToProps: DispatchProps = {
  setBookingRequestNotes,
  setBookingRequestAddress,
  setBookingRequestSubmitting,
  resetBookingRequest,
  setToastMessage,
};

const localStyles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { flex: 1 },
  scrollContent: { padding: 20, paddingBottom: 32 },
  label: { fontSize: 14, fontFamily: fonts.MONASANS_MEDIUM, marginBottom: 8 },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 14,
    fontSize: 15,
    fontFamily: fonts.MONASANS_REGULAR,
    minHeight: 100,
    textAlignVertical: 'top',
    marginBottom: 24,
  },
  addressInput: {
    minHeight: 48,
    textAlignVertical: 'center',
  },
  btn: { marginTop: 8 },
});

export default connect(mapStateToProps, mapDispatchToProps)(BookingRequestScreen);
