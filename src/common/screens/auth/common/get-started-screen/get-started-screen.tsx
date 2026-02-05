import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Wrench } from 'lucide-react-native';
import React from 'react';
import { View } from 'react-native';
import { PrimaryButton, RNText } from '../../../../components';
import config from '../../../../configs';
import { ScreenEnum } from '../../../../constants';
import { useTheme } from '../../../../contexts/theme-context';
import { AuthNavParamList } from '../../../../routes/param-list';
import { styles } from './styles';

const GetStartedScreen = () => {
  const { theme } = useTheme();
  const navigation = useNavigation<NativeStackNavigationProp<AuthNavParamList>>();
  const isProviderApp = config?.APP_VARIANT === 'provider';

  const registerScreen = isProviderApp ? ScreenEnum.RegisterProvider : ScreenEnum.RegisterCustomer;
  const tagline = isProviderApp
    ? 'Offer your services, grow your business.'
    : 'Get things fixed, simply.';
  const desc = isProviderApp
    ? 'Sign in or create a provider account to start offering services.'
    : 'Sign in or create an account to book services.';
  const createAccountTitle = isProviderApp ? 'Create provider account' : 'Create account';

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.content}>
        <View style={[styles.iconWrap, { backgroundColor: theme.primary + '14' }]}>
          <Wrench size={40} color={theme.primary} strokeWidth={2} />
        </View>
        <RNText style={[styles.logo, { color: theme.primary }]}>FixIT</RNText>
        <RNText style={[styles.tagline, { color: theme.text }]}>{tagline}</RNText>
        <RNText style={[styles.desc, { color: theme.textTertiary }]}>{desc}</RNText>
        <View style={styles.buttons}>
          <PrimaryButton
            title="Sign in"
            onPress={() => navigation.navigate(ScreenEnum.Login)}
            style={[styles.cta, { backgroundColor: theme.primary }]}
            textStyle={styles.ctaText}
          />
          <PrimaryButton
            title={createAccountTitle}
            onPress={() => navigation.navigate(registerScreen)}
            style={[
              styles.ctaSecondary,
              {
                backgroundColor: theme.surface,
                borderColor: theme.primary,
              },
            ]}
            textStyle={[styles.ctaSecondaryText, { color: theme.primary }]}
          />
        </View>
      </View>
    </View>
  );
};

export default GetStartedScreen;
