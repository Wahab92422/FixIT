import {PrimaryButton, RNText} from '../../../components';
import {useTheme} from '../../../contexts/theme-context';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {AuthNavParamList} from '../../../routes/param-list';
import {Wrench} from 'lucide-react-native';
import React from 'react';
import {Platform, View} from 'react-native';
import {styles} from './styles';

const GetStartedScreen = () => {
  const {theme} = useTheme();
  const navigation = useNavigation<NativeStackNavigationProp<AuthNavParamList>>();

  return (
    <View style={[styles.container, {backgroundColor: theme.background}]}>
      <View style={styles.content}>
        <View style={[styles.iconWrap, {backgroundColor: theme.primary + '14'}]}>
          <Wrench size={40} color={theme.primary} strokeWidth={2} />
        </View>
        <RNText style={[styles.logo, {color: theme.primary}]}>FixIT</RNText>
        <RNText style={[styles.tagline, {color: theme.text}]}>
          Get things fixed, simply.
        </RNText>
        <RNText style={[styles.desc, {color: theme.textTertiary}]}>
          Sign in or create an account to get started.
        </RNText>
        <View style={styles.buttons}>
          <PrimaryButton
            title="Sign in"
            onPress={() => navigation.navigate('Login')}
            style={[styles.cta, {backgroundColor: theme.primary}]}
            textStyle={styles.ctaText}
          />
          <PrimaryButton
            title="Sign up as Customer"
            onPress={() => navigation.navigate('RegisterCustomer')}
            style={[
              styles.ctaSecondary,
              {
                backgroundColor: theme.surface,
                borderColor: theme.primary,
              },
            ]}
            textStyle={[styles.ctaSecondaryText, {color: theme.primary}]}
          />
          <PrimaryButton
            title="Sign up as Provider"
            onPress={() => navigation.navigate('RegisterProvider')}
            style={[
              styles.ctaTertiary,
              {
                backgroundColor: theme.surface,
                borderColor: theme.primary,
              },
            ]}
            textStyle={[styles.ctaSecondaryText, {color: theme.primary}]}
          />
        </View>
      </View>
    </View>
  );
};

export default GetStartedScreen;
