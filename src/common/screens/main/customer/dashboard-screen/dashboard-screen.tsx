import {CustomHeader, RNText} from '../../../../components';
import {useTheme} from '../../../../contexts/theme-context';
import {LayoutDashboard, Sparkles} from 'lucide-react-native';
import React from 'react';
import {ScrollView, View} from 'react-native';
import {styles} from './styles';

const DashboardScreen = () => {
  const {theme} = useTheme();

  return (
    <View style={[styles.container, {backgroundColor: theme.background}]}>
      <CustomHeader title="Dashboard" drawer />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <View
          style={[
            styles.welcomeCard,
            {
              backgroundColor: theme.surface,
              borderColor: theme.border,
            },
          ]}>
          <View
            style={[
              styles.welcomeIconWrap,
              {backgroundColor: theme.primary + '18'},
            ]}>
            <LayoutDashboard
              size={32}
              color={theme.primary}
              strokeWidth={2}
            />
          </View>
          <RNText style={[styles.welcomeTitle, {color: theme.text}]}>
            Welcome to FixIT
          </RNText>
          <RNText style={[styles.welcomeSubtitle, {color: theme.textTertiary}]}>
            Your home base. New features and updates will show up here.
          </RNText>
        </View>

        <View style={styles.quickRow}>
          <View
            style={[
              styles.quickCard,
              styles.quickCardLeft,
              {
                backgroundColor: theme.surface,
                borderColor: theme.border,
              },
            ]}>
            <Sparkles size={22} color={theme.primary} strokeWidth={2} />
            <RNText style={[styles.quickLabel, {color: theme.textSecondary}]}>
              Coming soon
            </RNText>
            <RNText style={[styles.quickHint, {color: theme.textTertiary}]}>
              New tools
            </RNText>
          </View>
          <View
            style={[
              styles.quickCard,
              styles.quickCardRight,
              {
                backgroundColor: theme.surface,
                borderColor: theme.border,
              },
            ]}>
            <LayoutDashboard size={22} color={theme.primary} strokeWidth={2} />
            <RNText style={[styles.quickLabel, {color: theme.textSecondary}]}>
              Coming soon
            </RNText>
            <RNText style={[styles.quickHint, {color: theme.textTertiary}]}>
              Activity
            </RNText>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default DashboardScreen;
