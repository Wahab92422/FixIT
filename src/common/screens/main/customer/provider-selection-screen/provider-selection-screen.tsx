import type { RouteProp } from '@react-navigation/native';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { User } from 'lucide-react-native';
import React, { useCallback, useEffect } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, TouchableOpacity, View } from 'react-native';
import { connect } from 'react-redux';
import { CustomHeader, RNText } from '../../../../components';
import { fonts, ScreenEnum } from '../../../../constants';
import { useTheme } from '../../../../contexts/theme-context';
import type { Provider } from '../../../../data/models/domain';
import {
  setProviderSelectionService,
  startProviderSelectionListener,
  stopProviderSelectionListener,
} from '../../../../redux/slice/provider-selection/provider-selection-slice';
import type { RootState } from '../../../../redux/store';
import type { MainNavParamList } from '../../../../routes/param-list';

interface StateProps {
  list: Provider[];
  loading: boolean;
  loadingMore: boolean;
  hasMore: boolean;
  serviceName: string | null;
}

interface DispatchProps {
  setProviderSelectionService: (p: { serviceId: string; serviceName: string }) => void;
  startProviderSelectionListener: (p: { serviceId: string; serviceName: string }) => void;
  stopProviderSelectionListener: () => void;
}

type Props = StateProps & DispatchProps;

const ProviderSelectionScreen = ({
  list,
  loading,
  loadingMore,
  hasMore,
  serviceName,
  setProviderSelectionService: setService,
  startProviderSelectionListener: startListener,
  stopProviderSelectionListener: stopListener,
}: Props) => {
  const { theme } = useTheme();
  const navigation = useNavigation<NativeStackNavigationProp<MainNavParamList>>();
  const route = useRoute<RouteProp<MainNavParamList, 'ProviderSelection'>>();
  const { serviceId, serviceName: paramServiceName } = route.params;

  useEffect(() => {
    const id = serviceId ?? '';
    const name = paramServiceName ?? '';
    if (id) {
      startListener({ serviceId: id, serviceName: name });
    }
    return () => {
      stopListener();
    };
  }, [serviceId, paramServiceName, startListener, stopListener]);

  const onLoadMore = useCallback(() => {
    // Real-time listener loads all providers, no pagination needed
  }, []);

  const onProviderPress = useCallback(
    (providerId: string) => {
      navigation.navigate(ScreenEnum.ProviderDetails, { providerId });
    },
    [navigation],
  );

  const renderItem = useCallback(
    ({ item }: { item: Provider }) => (
      <TouchableOpacity
        activeOpacity={0.85}
        onPress={() => onProviderPress(item.id)}
        style={[localStyles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
        <View style={[localStyles.avatarWrap, { backgroundColor: theme.primary + '18' }]}>
          <User size={24} color={theme.primary} strokeWidth={2} />
        </View>
        <View style={localStyles.body}>
          <RNText style={[localStyles.name, { color: theme.text }]}>{item.fullName}</RNText>
          <RNText style={[localStyles.meta, { color: theme.textSecondary }]}>
            {item.city}
            {item.area ? ` · ${item.area}` : ''} · {item.rating} ★
          </RNText>
        </View>
      </TouchableOpacity>
    ),
    [theme, onProviderPress],
  );

  const renderFooter = () => {
    if (!loadingMore) return null;
    return (
      <View style={localStyles.footer}>
        <ActivityIndicator size="small" color={theme.primary} />
      </View>
    );
  };

  if (loading && list?.length === 0) {
    return (
      <View style={[localStyles.container, { backgroundColor: theme.background }]}>
        <CustomHeader title={serviceName ?? 'Providers'} isGoBack />
        <View style={localStyles.centered}>
          <ActivityIndicator size="small" color={theme.primary} />
        </View>
      </View>
    );
  }

  return (
    <View style={[localStyles.container, { backgroundColor: theme.background }]}>
      <CustomHeader title={serviceName ?? 'Providers'} isGoBack />
      {list.length === 0 ? (
        <View
          style={[
            localStyles.emptyCard,
            { backgroundColor: theme.surface, borderColor: theme.border },
          ]}>
          <User size={32} color={theme.textTertiary} strokeWidth={2} />
          <RNText style={[localStyles.emptyText, { color: theme.textTertiary }]}>
            No providers for this service
          </RNText>
        </View>
      ) : (
        <FlatList
          data={list}
          keyExtractor={p => p.id}
          contentContainerStyle={localStyles.listContent}
          renderItem={renderItem}
          onEndReached={onLoadMore}
          onEndReachedThreshold={0.3}
          ListFooterComponent={renderFooter}
        />
      )}
    </View>
  );
};

const mapStateToProps = (state: RootState): StateProps => ({
  list: state.providerSelection?.list ?? [],
  loading: state.providerSelection?.loading ?? false,
  loadingMore: state.providerSelection?.loadingMore ?? false,
  hasMore: state.providerSelection?.hasMore ?? true,
  serviceName: state.providerSelection?.serviceName ?? null,
});

const mapDispatchToProps: DispatchProps = {
  setProviderSelectionService,
  startProviderSelectionListener,
  stopProviderSelectionListener,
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
  avatarWrap: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  body: { flex: 1 },
  name: { fontSize: 16, fontFamily: fonts.MONASANS_SEMIBOLD },
  meta: { fontSize: 13, fontFamily: fonts.MONASANS_MEDIUM, marginTop: 2 },
  footer: { paddingVertical: 16, alignItems: 'center' },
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
});

export default connect(mapStateToProps, mapDispatchToProps)(ProviderSelectionScreen);
