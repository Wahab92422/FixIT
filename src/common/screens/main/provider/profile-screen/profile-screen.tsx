import {CustomHeader, PrimaryButton, RNText} from '../../../../components';
import {ScreenEnum} from '../../../../constants';
import {useTheme} from '../../../../contexts/theme-context';
import {User} from '../../../../data/models/domain';
import {SquarePen, User as UserIcon} from 'lucide-react-native';
import React from 'react';
import {TouchableOpacity, View} from 'react-native';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {connect} from 'react-redux';
import {RootState} from '../../../../redux/store';
import {navigate} from '../../../../root-navigation';
import {styles} from './style';

interface IProps {
  currentUser?: User;
}

const mapStateToProps = (state: RootState) => {
  return {
    currentUser: state.auth.currentUser,
  };
};

const ProfileScreen = ({currentUser}: IProps) => {
  const {theme} = useTheme();

  const handleBasicInfo = () => {
    navigate(ScreenEnum.EditProfile);
  };

  const handleChangePassword = () => {
    navigate(ScreenEnum.ChangePassword);
  };

  const dynamicStyles = {
    container: {backgroundColor: theme.background},
    headerCard: {
      backgroundColor: theme.surface,
      borderColor: theme.border,
    },
    headerIconWrap: {backgroundColor: theme.primary + '18'},
    name: {color: theme.text},
    role: {color: theme.textTertiary},
    card: {backgroundColor: theme.surface, borderColor: theme.border},
    mainLabel: {color: theme.textSecondary},
    edit: {color: theme.primary},
    label: {color: theme.textTertiary},
    value: {color: theme.text},
    divider: {backgroundColor: theme.border},
    innerRow: {borderBottomColor: theme.border},
  };

  return (
    <View style={[styles.container, dynamicStyles.container]}>
      <CustomHeader title="Profile" drawer />
      <KeyboardAwareScrollView
        style={styles.scroll}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.contentContainerStyle}
        showsVerticalScrollIndicator={false}>
        <View
          style={[
            styles.headerCard,
            dynamicStyles.headerCard,
          ]}>
          <View
            style={[
              styles.headerIconWrap,
              dynamicStyles.headerIconWrap,
            ]}>
            <UserIcon size={40} color={theme.primary} strokeWidth={2} />
          </View>
          <RNText style={[styles.name, dynamicStyles.name]} numberOfLines={1}>
            {currentUser?.name ?? '—'}
          </RNText>
          <RNText style={[styles.role, dynamicStyles.role]} numberOfLines={1}>
            {currentUser?.role ?? '—'}
          </RNText>
        </View>

        <View style={[styles.card, dynamicStyles.card]}>
          <View style={styles.topRow}>
            <RNText style={[styles.mainLabel, dynamicStyles.mainLabel]}>
              Basic information
            </RNText>
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={handleBasicInfo}
              style={styles.editBtn}>
              <SquarePen color={theme.primary} size={18} strokeWidth={2} />
              <RNText style={[styles.edit, dynamicStyles.edit]}>Edit</RNText>
            </TouchableOpacity>
          </View>
          <View style={[styles.divider, dynamicStyles.divider]} />
          <View style={[styles.innerRow, dynamicStyles.innerRow]}>
            <RNText style={[styles.label, dynamicStyles.label]}>Full name</RNText>
            <RNText style={[styles.value, dynamicStyles.value]} numberOfLines={1}>
              {currentUser?.name ?? '—'}
            </RNText>
          </View>
          <View style={[styles.innerRow, dynamicStyles.innerRow]}>
            <RNText style={[styles.label, dynamicStyles.label]}>Username</RNText>
            <RNText style={[styles.value, dynamicStyles.value]} numberOfLines={1}>
              {currentUser?.username ?? '—'}
            </RNText>
          </View>
          <View style={[styles.innerRow, dynamicStyles.innerRow]}>
            <RNText style={[styles.label, dynamicStyles.label]}>Email</RNText>
            <RNText style={[styles.value, dynamicStyles.value]} numberOfLines={1}>
              {currentUser?.email ?? '—'}
            </RNText>
          </View>
          <View style={[styles.innerRow, dynamicStyles.innerRow]}>
            <RNText style={[styles.label, dynamicStyles.label]}>Role</RNText>
            <RNText style={[styles.value, dynamicStyles.value]} numberOfLines={1}>
              {currentUser?.role ?? '—'}
            </RNText>
          </View>
        </View>

        <View style={[styles.card, dynamicStyles.card]}>
          <RNText style={[styles.mainLabel, dynamicStyles.mainLabel]}>
            Security
          </RNText>
          <View style={[styles.divider, dynamicStyles.divider]} />
          <View style={[styles.innerRow, dynamicStyles.innerRow]}>
            <RNText style={[styles.label, dynamicStyles.label]}>Password</RNText>
            <RNText style={[styles.value, dynamicStyles.value]}>••••••••••</RNText>
          </View>
          <PrimaryButton
            style={[styles.btn, {backgroundColor: theme.primary}]}
            textStyle={styles.btnText}
            onPress={handleChangePassword}
            title="Change password"
          />
        </View>
      </KeyboardAwareScrollView>
    </View>
  );
};

export default connect(mapStateToProps)(ProfileScreen);
