import React from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import type { LucideIcon } from 'lucide-react-native';

import RNText from '../rn-text';
import { useTheme } from '@contexts/theme-context';
import { fonts } from '@constants';
import { ScreenPlaceholder } from './screen-placeholders';

interface PlaceholderProps {
  /**
   * Show shimmer loading placeholder
   */
  loading?: boolean;
  /**
   * Screen variant for specific placeholder layout
   * - 'services': Services screen skeleton
   * - 'providers': Providers screen skeleton
   * - 'default': Generic placeholder
   */
  variant?: 'services' | 'providers' | 'default';
  /**
   * Icon to display (from lucide-react-native)
   */
  icon?: LucideIcon;
  /**
   * Text to display below the icon
   */
  text?: string;
  /**
   * Custom container style
   */
  containerStyle?: ViewStyle;
  /**
   * Inline mode - shows a compact placeholder instead of full screen
   */
  inline?: boolean;
  /**
   * Number of skeleton items to show (for list variants)
   */
  count?: number;
}

/**
 * Reusable placeholder component for loading and empty states with shimmer effect
 * Screen-specific variants available: 'services', 'providers', 'default'
 */
const Placeholder: React.FC<PlaceholderProps> = ({
  loading = false,
  variant = 'default',
  icon: Icon,
  text,
  containerStyle,
  inline = false,
  count = 3,
}) => {
  const { theme } = useTheme();

  if (loading) {
    return (
      <ScreenPlaceholder
        variant={variant}
        inline={inline}
        containerStyle={containerStyle}
        count={count}
      />
    );
  }

  if (Icon || text) {
    return (
      <View
        style={[
          inline ? styles.inlineContainer : styles.fullContainer,
          containerStyle,
        ]}>
        {Icon && (
          <Icon
            size={inline ? 24 : 32}
            color={theme.textTertiary}
            strokeWidth={2}
          />
        )}
        {text && (
          <RNText
            style={[
              styles.text,
              { color: theme.textTertiary },
              inline && styles.inlineText,
            ]}>
            {text}
          </RNText>
        )}
      </View>
    );
  }

  return null;
};

const styles = StyleSheet.create({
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
  text: {
    marginTop: 12,
    fontSize: 15,
    fontFamily: fonts.MONASANS_MEDIUM,
    textAlign: 'center',
  },
  inlineText: {
    marginTop: 8,
    fontSize: 14,
  },
});

export default Placeholder;
