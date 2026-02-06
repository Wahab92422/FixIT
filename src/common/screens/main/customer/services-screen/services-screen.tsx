/**
 * Services screen: icon, name, provider count. State from Redux (services slice).
 */
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Wrench } from 'lucide-react-native';
import React, { useCallback, useEffect } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, TouchableOpacity, View } from 'react-native';
import { connect } from 'react-redux';
import { CustomHeader, RNText } from '../../../../components';
import { fonts, ScreenEnum } from '../../../../constants';
import { useTheme } from '../../../../contexts/theme-context';
import type { Service } from '../../../../data/models/domain';
import {
  fetchProviderCounts,
  fetchServices,
} from '../../../../redux/slice/services/services-slice';
import type { RootState } from '../../../../redux/store';
import type { MainNavParamList } from '../../../../routes/param-list';

interface StateProps {
  services: Service[];
  servicesLoading: boolean;
  providerCountsByServiceId: Record<string, number>;
  providerCountsLoading: boolean;
}

interface DispatchProps {
  fetchServices: () => void;
  fetchProviderCounts: () => void;
}

type Props = StateProps & DispatchProps;

function ServiceCard({
  service,
  providerCount,
  onPress,
  theme,
}: {
  service: Service;
  providerCount: number;
  onPress: () => void;
  theme: Record<string, string>;
}) {
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      style={[localStyles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
      <View style={[localStyles.iconWrap, { backgroundColor: theme.primary + '18' }]}>
        <Wrench size={28} color={theme.primary} strokeWidth={2} />
      </View>
      <View style={localStyles.body}>
        <RNText style={[localStyles.name, { color: theme.text }]}>{service.name}</RNText>
        <RNText style={[localStyles.count, { color: theme.textSecondary }]}>
          {providerCount} provider{providerCount !== 1 ? 's' : ''}
        </RNText>
      </View>
    </TouchableOpacity>
  );
}

const ServicesScreen = ({
  services,
  servicesLoading,
  providerCountsByServiceId,
  providerCountsLoading,
  fetchServices: fetchServicesProp,
  fetchProviderCounts: fetchCountsProp,
}: Props) => {
  const { theme } = useTheme();
  const navigation = useNavigation<NativeStackNavigationProp<MainNavParamList>>();

  useEffect(() => {
    fetchServicesProp();
  }, [fetchServicesProp]);

  useEffect(() => {
    if (services.length > 0 && !servicesLoading) fetchCountsProp();
  }, [services.length, servicesLoading, fetchCountsProp]);

  const onServicePress = useCallback(
    (service: Service) => {
      navigation.navigate(ScreenEnum.ProviderSelection, {
        serviceId: service.id,
        serviceName: service.name,
      });
    },
    [navigation],
  );

  const loading = servicesLoading || (services?.length > 0 && providerCountsLoading);

  if (servicesLoading && services.length === 0) {
    return (
      <View style={[localStyles.container, { backgroundColor: theme.background }]}>
        <CustomHeader title="Services" drawer />
        <View style={localStyles.centered}>
          <ActivityIndicator size="small" color={theme.primary} />
        </View>
      </View>
    );
  }

  if (services.length === 0) {
    return (
      <View style={[localStyles.container, { backgroundColor: theme.background }]}>
        <CustomHeader title="Services" drawer />
        <View
          style={[
            localStyles.emptyCard,
            { backgroundColor: theme.surface, borderColor: theme.border },
          ]}>
          <Wrench size={32} color={theme.textTertiary} strokeWidth={2} />
          <RNText style={[localStyles.emptyText, { color: theme.textTertiary }]}>
            No services available
          </RNText>
        </View>
      </View>
    );
  }

  return (
    <View style={[localStyles.container, { backgroundColor: theme.background }]}>
      <CustomHeader title="Services" drawer />
      {loading && (
        <View style={localStyles.inlineLoader}>
          <ActivityIndicator size="small" color={theme.primary} />
        </View>
      )}
      <FlatList
        data={services}
        keyExtractor={s => s.id}
        contentContainerStyle={localStyles.listContent}
        renderItem={({ item }) => (
          <ServiceCard
            service={item}
            providerCount={providerCountsByServiceId[item.id] ?? 0}
            onPress={() => onServicePress(item)}
            theme={theme}
          />
        )}
      />
    </View>
  );
};

const mapStateToProps = (state: RootState): StateProps => ({
  services: state.services?.services ?? [],
  servicesLoading: state.services?.loading ?? false,
  providerCountsByServiceId: state.services?.providerCountsByServiceId ?? {},
  providerCountsLoading: state.services?.providerCountsLoading ?? false,
});

const mapDispatchToProps: DispatchProps = {
  fetchServices,
  fetchProviderCounts,
};

const localStyles = StyleSheet.create({
  container: { flex: 1 },
  listContent: { padding: 20, paddingBottom: 32 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 12,
  },
  iconWrap: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  body: { flex: 1 },
  name: { fontSize: 17, fontFamily: fonts.MONASANS_SEMIBOLD },
  count: { fontSize: 14, fontFamily: fonts.MONASANS_MEDIUM, marginTop: 4 },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyCard: {
    flex: 1,
    margin: 20,
    borderRadius: 16,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: { marginTop: 12, fontSize: 15, fontFamily: fonts.MONASANS_MEDIUM },
  inlineLoader: { paddingVertical: 8, alignItems: 'center' },
});

export default connect(mapStateToProps, mapDispatchToProps)(ServicesScreen);
