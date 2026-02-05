import { Formik, FormikValues } from 'formik';
import React from 'react';
import { Keyboard, View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { connect } from 'react-redux';
import { FormikInput, PrimaryButton, ProgressDialog, RNText } from '../../../../components';
import { ScreenEnum } from '../../../../constants';
import { useTheme } from '../../../../contexts/theme-context';
import { User } from '../../../../data/models/domain';
import {
  setOnboardingComplete,
  setUpdateProfileLoading,
} from '../../../../redux/slice/auth/auth-slice';
import { setToastMessage } from '../../../../redux/slice/common/toast-message-slice';
import store, { RootState } from '../../../../redux/store';
import { replace } from '../../../../root-navigation';
import { updateProviderProfile } from '../../../../services';
import { styles } from './style';

interface IProps {
  currentUser?: User;
  onboardingLoading: boolean;
}

const mapStateToProps = (state: RootState) => ({
  currentUser: state.auth.currentUser,
  onboardingLoading: state.auth.updateProfileLoading,
});

const ProviderOnboardingScreen = ({ currentUser, onboardingLoading }: IProps) => {
  const { theme } = useTheme();
  const dispatch = store.store.dispatch;
  const providerId = currentUser?.id ?? '';

  const handleComplete = async (values: FormikValues) => {
    Keyboard.dismiss();
    if (!providerId) return;
    dispatch(setUpdateProfileLoading(true));
    try {
      await updateProviderProfile(providerId, {
        area: (values.area as string)?.trim() || undefined,
        cnicNumber: (values.cnicNumber as string)?.trim() || undefined,
        profileImage: (values.profileImage as string)?.trim() || undefined,
        onboardingComplete: true,
      });
      dispatch(setOnboardingComplete(true));
      dispatch(setToastMessage('Profile complete. Welcome!'));
      replace(ScreenEnum.BottomTabNav);
    } catch (err: unknown) {
      const message =
        err && typeof err === 'object' && 'message' in err
          ? String((err as { message: string }).message)
          : 'Failed to save. Please try again.';
      dispatch(setToastMessage(message));
    } finally {
      dispatch(setUpdateProfileLoading(false));
    }
  };

  const dynamicStyles = {
    container: { backgroundColor: theme.background },
    form: {
      backgroundColor: theme.surface,
      shadowColor: theme.black,
    },
    title: { color: theme.text },
    subTitle: { color: theme.textTertiary },
  };

  return (
    <View style={[styles.container, dynamicStyles.container]}>
      <KeyboardAwareScrollView
        style={styles.scroll}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.contentContainerStyle}
        showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <RNText style={[styles.title, dynamicStyles.title]}>Complete your profile</RNText>
          <RNText style={[styles.subTitle, dynamicStyles.subTitle]}>
            Add a few more details so customers can find and book you easily.
          </RNText>
        </View>
        <Formik
          initialValues={{
            area: '',
            cnicNumber: '',
            profileImage: '',
          }}
          onSubmit={handleComplete}>
          {({ handleSubmit, handleChange, values }) => (
            <View style={[styles.form, dynamicStyles.form]}>
              <FormikInput
                name="area"
                label="Area / Locality"
                placeholder="e.g. DHA, Gulberg"
                value={values.area}
                onChangeText={handleChange('area')}
                containerStyle={styles.inputContainer}
              />
              <FormikInput
                name="cnicNumber"
                label="CNIC number (optional)"
                placeholder="e.g. 35201-1234567-1"
                value={values.cnicNumber}
                onChangeText={handleChange('cnicNumber')}
                containerStyle={styles.inputContainer}
              />
              <FormikInput
                name="profileImage"
                label="Profile image URL (optional)"
                placeholder="https://..."
                value={values.profileImage}
                onChangeText={handleChange('profileImage')}
                autoCapitalize="none"
                containerStyle={styles.inputContainer}
              />
              <PrimaryButton
                onPress={handleSubmit}
                title="Complete profile"
                style={[styles.button, { backgroundColor: theme.primary }]}
                textStyle={[styles.btnText, { color: '#fff' }]}
              />
            </View>
          )}
        </Formik>
      </KeyboardAwareScrollView>
      {onboardingLoading && <ProgressDialog visible={onboardingLoading} />}
    </View>
  );
};

export default connect(mapStateToProps)(ProviderOnboardingScreen);
