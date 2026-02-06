/**
 * Provider Details: profile and Book provider button. State from Redux (providerDetails slice).
 */
import type { RouteProp } from '@react-navigation/native';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Mail, MapPin, Phone, Star, User } from 'lucide-react-native';
import React, { useCallback, useEffect } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, View } from 'react-native';
import { connect } from 'react-redux';
import { CustomHeader, PrimaryButton, RNText } from '../../../../components';
import { fonts, ScreenEnum } from '../../../../constants';
import { useTheme } from '../../../../contexts/theme-context';
import {
  startProviderDetailsListener,
  stopProviderDetailsListener,
} from '../../../../redux/slice/provider-details/provider-details-slice';
import type { RootState } from '../../../../redux/store';
import type { MainNavParamList } from '../../../../routes/param-list';

interface StateProps {
  selectedProvider: RootState['providerDetails']['selectedProvider'];
  loading: boolean;
  services: RootState['services']['services'];
}

interface DispatchProps {
  startProviderDetailsListener: (id: string) => void;
  stopProviderDetailsListener: () => void;
}

type Props = StateProps & DispatchProps;

function getServiceDisplayNames(
  providerServices: string[],
  services: { id: string; name: string }[],
): string[] {
  return providerServices.map(value => {
    const found = services.find(s => s.id === value || s.name === value);
    return found ? found.name : value;
  });
}

const ProviderDetailsScreen = ({
  selectedProvider: provider,
  loading,
  services,
  startProviderDetailsListener: startListener,
  stopProviderDetailsListener: stopListener,
}: Props) => {
  const { theme } = useTheme();
  const navigation = useNavigation<NativeStackNavigationProp<MainNavParamList>>();
  const route = useRoute<RouteProp<MainNavParamList, 'ProviderDetails'>>();
  const { providerId } = route.params;

  useEffect(() => {
    if (providerId?.trim()) {
      startListener(providerId.trim());
    }
    return () => {
      stopListener();
    };
  }, [providerId, startListener, stopListener]);

  const onBookProvider = useCallback(() => {
    navigation.navigate(ScreenEnum.BookingRequest, { providerId, serviceId: undefined });
  }, [navigation, providerId]);

  if (loading && !provider) {
    return (
      <View style={[localStyles.container, { backgroundColor: theme.background }]}>
        <CustomHeader title="Provider" isGoBack />
        <View style={localStyles.centered}>
          <ActivityIndicator size="small" color={theme.primary} />
        </View>
      </View>
    );
  }

  if (!loading && !provider) {
    return (
      <View style={[localStyles.container, { backgroundColor: theme.background }]}>
        <CustomHeader title="Provider" isGoBack />
        <View
          style={[
            localStyles.emptyCard,
            { backgroundColor: theme.surface, borderColor: theme.border },
          ]}>
          <RNText style={[localStyles.emptyText, { color: theme.textTertiary }]}>
            Provider not found
          </RNText>
        </View>
      </View>
    );
  }

  return (
    <View style={[localStyles.container, { backgroundColor: theme.background }]}>
      <CustomHeader title={provider!.fullName} isGoBack />
      <ScrollView
        style={localStyles.scroll}
        contentContainerStyle={localStyles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <View
          style={[localStyles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
          <View style={[localStyles.avatarWrap, { backgroundColor: theme.primary + '18' }]}>
            <User size={40} color={theme.primary} strokeWidth={2} />
          </View>
          <RNText style={[localStyles.name, { color: theme.text }]}>{provider!.fullName}</RNText>
          <View style={localStyles.ratingRow}>
            <Star size={16} color={theme.primary} fill={theme.primary} strokeWidth={2} />
            <RNText style={[localStyles.rating, { color: theme.textSecondary }]}>
              {provider!.rating} ({provider!.totalReviews} reviews)
            </RNText>
          </View>
          {provider!.experienceYears > 0 && (
            <RNText style={[localStyles.meta, { color: theme.textSecondary }]}>
              {provider!.experienceYears} years experience
            </RNText>
          )}
        </View>

        <View
          style={[
            localStyles.section,
            { backgroundColor: theme.surface, borderColor: theme.border },
          ]}>
          {provider!.phoneNumber ? (
            <View style={localStyles.row}>
              <Phone size={20} color={theme.textSecondary} strokeWidth={2} />
              <RNText style={[localStyles.label, { color: theme.text }]}>
                {provider!.phoneNumber}
              </RNText>
            </View>
          ) : null}
          {provider!.email ? (
            <View style={localStyles.row}>
              <Mail size={20} color={theme.textSecondary} strokeWidth={2} />
              <RNText style={[localStyles.label, { color: theme.text }]}>{provider!.email}</RNText>
            </View>
          ) : null}
          {provider!.city || provider!.area ? (
            <View style={localStyles.row}>
              <MapPin size={20} color={theme.textSecondary} strokeWidth={2} />
              <RNText style={[localStyles.label, { color: theme.text }]}>
                {[provider!.city, provider!.area].filter(Boolean).join(', ')}
              </RNText>
            </View>
          ) : null}
        </View>

        {provider!.services.length > 0 && (
          <View
            style={[
              localStyles.section,
              { backgroundColor: theme.surface, borderColor: theme.border },
            ]}>
            <RNText style={[localStyles.sectionTitle, { color: theme.text }]}>Services</RNText>
            <RNText style={[localStyles.label, { color: theme.textSecondary }]}>
              {getServiceDisplayNames(provider!.services, services).join(', ')}
            </RNText>
          </View>
        )}

        <PrimaryButton title="Book provider" onPress={onBookProvider} style={localStyles.bookBtn} />
      </ScrollView>
    </View>
  );
};

const mapStateToProps = (state: RootState): StateProps => ({
  selectedProvider: state.providerDetails?.selectedProvider ?? null,
  loading: state.providerDetails?.loading ?? false,
  services: state.services?.services ?? [],
});

const mapDispatchToProps: DispatchProps = {
  startProviderDetailsListener,
  stopProviderDetailsListener,
};

const localStyles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { flex: 1 },
  scrollContent: { padding: 20, paddingBottom: 32 },
  card: {
    alignItems: 'center',
    padding: 24,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 16,
  },
  avatarWrap: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  name: { fontSize: 20, fontFamily: fonts.MONASANS_BOLD },
  ratingRow: { flexDirection: 'row', alignItems: 'center', marginTop: 6, gap: 6 },
  rating: { fontSize: 14, fontFamily: fonts.MONASANS_MEDIUM },
  meta: { fontSize: 14, fontFamily: fonts.MONASANS_MEDIUM, marginTop: 4 },
  section: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 16,
  },
  sectionTitle: { fontSize: 15, fontFamily: fonts.MONASANS_SEMIBOLD, marginBottom: 8 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 10 },
  label: { flex: 1, fontSize: 14, fontFamily: fonts.MONASANS_MEDIUM },
  bookBtn: { marginTop: 8 },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyCard: {
    flex: 1,
    margin: 20,
    borderRadius: 16,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: { fontSize: 15, fontFamily: fonts.MONASANS_MEDIUM },
});

export default connect(mapStateToProps, mapDispatchToProps)(ProviderDetailsScreen);
