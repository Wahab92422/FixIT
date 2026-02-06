import React from 'react';
import { FlatList, StyleSheet, View, ViewStyle } from 'react-native';
import { useTheme } from '@contexts/theme-context';
import { ShimmerSkeleton } from './shimmer-skeleton';

interface ScreenPlaceholderProps {
  variant: 'services' | 'providers' | 'default';
  inline?: boolean;
  containerStyle?: ViewStyle;
  count?: number;
}

/**
 * Screen-specific placeholder layouts with shimmer effect
 */
export const ScreenPlaceholder: React.FC<ScreenPlaceholderProps> = ({
  variant,
  inline = false,
  containerStyle,
  count = 3,
}) => {
  const { theme } = useTheme();

  const renderServicesPlaceholder = () => {
    const items = Array.from({ length: count }, (_, i) => i);
    return (
      <View style={[inline ? styles.inlineListContainer : styles.listContainer, containerStyle]}>
        <FlatList
          data={items}
          keyExtractor={item => `skeleton-${item}`}
          scrollEnabled={false}
          contentContainerStyle={inline ? styles.inlineListContent : styles.listContent}
          renderItem={() => (
            <View
              style={[
                styles.serviceCard,
                {
                  backgroundColor: theme.surface,
                  borderColor: theme.border,
                },
              ]}>
              {/* Icon placeholder */}
              <ShimmerSkeleton
                width={52}
                height={52}
                borderRadius={26}
                style={styles.iconSkeleton}
              />
              {/* Text placeholders */}
              <View style={styles.textContainer}>
                <ShimmerSkeleton width="70%" height={18} borderRadius={4} />
                <ShimmerSkeleton
                  width="40%"
                  height={14}
                  borderRadius={4}
                  style={styles.countSkeleton}
                />
              </View>
            </View>
          )}
        />
      </View>
    );
  };

  const renderProvidersPlaceholder = () => {
    const items = Array.from({ length: count }, (_, i) => i);
    return (
      <View style={[inline ? styles.inlineListContainer : styles.listContainer, containerStyle]}>
        <FlatList
          data={items}
          keyExtractor={item => `skeleton-${item}`}
          scrollEnabled={false}
          contentContainerStyle={inline ? styles.inlineListContent : styles.listContent}
          renderItem={() => (
            <View
              style={[
                styles.providerCard,
                {
                  backgroundColor: theme.surface,
                  borderColor: theme.border,
                },
              ]}>
              {/* Avatar placeholder */}
              <ShimmerSkeleton
                width={48}
                height={48}
                borderRadius={24}
                style={styles.avatarSkeleton}
              />
              {/* Text placeholders */}
              <View style={styles.textContainer}>
                <ShimmerSkeleton width="60%" height={16} borderRadius={4} />
                <ShimmerSkeleton
                  width="50%"
                  height={14}
                  borderRadius={4}
                  style={styles.metaSkeleton}
                />
              </View>
            </View>
          )}
        />
      </View>
    );
  };

  const renderDefaultPlaceholder = () => {
    return (
      <View
        style={[
          inline ? styles.inlineContainer : styles.fullContainer,
          containerStyle,
        ]}>
        <ShimmerSkeleton width={80} height={80} borderRadius={40} />
        <ShimmerSkeleton
          width={120}
          height={16}
          borderRadius={4}
          style={styles.defaultTextSkeleton}
        />
        <ShimmerSkeleton width={100} height={14} borderRadius={4} />
      </View>
    );
  };

  switch (variant) {
    case 'services':
      return renderServicesPlaceholder();
    case 'providers':
      return renderProvidersPlaceholder();
    default:
      return renderDefaultPlaceholder();
  }
};

const styles = StyleSheet.create({
  listContainer: {
    flex: 1,
  },
  listContent: {
    padding: 20,
    paddingBottom: 32,
  },
  inlineListContainer: {
    width: '100%',
  },
  inlineListContent: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 8,
  },
  serviceCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 12,
  },
  iconSkeleton: {
    marginRight: 16,
  },
  textContainer: {
    flex: 1,
  },
  countSkeleton: {
    marginTop: 8,
  },
  providerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 12,
  },
  avatarSkeleton: {
    marginRight: 16,
  },
  metaSkeleton: {
    marginTop: 6,
  },
  fullContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  inlineContainer: {
    paddingVertical: 16,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  defaultTextSkeleton: {
    marginTop: 16,
    marginBottom: 8,
  },
});
