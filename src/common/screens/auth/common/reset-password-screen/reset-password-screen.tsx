import {FormikInput, PrimaryButton, ProgressDialog, RNText} from '../../../../components';
import AuthWrapper from '../../../../components/auth-wrapper';
import {ScreenEnum, yupSchemas} from '../../../../constants';
import {useTheme} from '../../../../contexts/theme-context';
import {useIsFocused} from '@react-navigation/native';
import {setResetPasswordLoading} from '../../../../redux/slice/auth/auth-slice';
import {setToastMessage} from '../../../../redux/slice/common/toast-message-slice';
import store, {RootState} from '../../../../redux/store';
import {AuthRouteProp} from '../../../../routes/param-list';
import {Formik, FormikValues} from 'formik';
import React, {useEffect, useRef} from 'react';
import {Keyboard, View} from 'react-native';
import {connect} from 'react-redux';
import {goBack} from '../../../../root-navigation';
import {updatePassword} from '../../../../services';
import {styles} from './style';

interface IProps {
  route: AuthRouteProp<ScreenEnum.ResetPassword>;
  resetPasswordLoading: boolean;
}

const mapStateToProps = (state: RootState) => {
  return {
    resetPasswordLoading: state.auth.resetPasswordLoading,
  };
};

const ResetPasswordScreen = ({resetPasswordLoading, route}: IProps) => {
  const {theme} = useTheme();
  const dispatch = store.store.dispatch;
  const isFocused = useIsFocused();
  const formRef = useRef<any>(null);

  useEffect(() => {
    if (isFocused && formRef.current) {
      formRef.current.resetForm();
    }
  }, [isFocused]);

  const handleReset = async (values: FormikValues, callBack: Function) => {
    const {newPassword} = values;
    Keyboard.dismiss();
    if (!newPassword) return;
    dispatch(setResetPasswordLoading(true));
    try {
      await updatePassword(newPassword);
      dispatch(setToastMessage('Password updated. You can sign in now.'));
      goBack();
    } catch (err: unknown) {
      const message =
        err && typeof err === 'object' && 'message' in err
          ? String((err as {message: string}).message)
          : 'Failed to update password.';
      dispatch(setToastMessage(message));
    } finally {
      dispatch(setResetPasswordLoading(false));
    }
    callBack?.();
  };

  const handleBack = () => {
    goBack();
  };

  const dynamicStyles = {
    container: {backgroundColor: theme.primaryLight},
    form: {
      backgroundColor: theme.surface,
      shadowColor: theme.black,
    },
    title: {color: theme.text},
    subTitle: {color: theme.textTertiary},
    btnBack: {borderColor: theme.border},
    btnBackText: {color: theme.textSecondary},
  };

  return (
    <View style={[styles.container, dynamicStyles.container]}>
      <AuthWrapper>
        <Formik
          innerRef={formRef}
          initialValues={{
            newPassword: '',
            confirmPassword: '',
          }}
          validationSchema={yupSchemas.resetSchema}
          onSubmit={(values: FormikValues, {resetForm}) => {
            handleReset(values, resetForm);
          }}>
          {({handleSubmit, handleChange, values, errors, touched}) => (
            <View style={[styles.form, dynamicStyles.form]}>
              <RNText style={[styles.title, dynamicStyles.title]}>
                Set new password
              </RNText>
              <RNText style={[styles.subTitle, dynamicStyles.subTitle]}>
                Create a new password to access your FixIT account.
              </RNText>

              <FormikInput
                name="newPassword"
                label="New Password"
                placeholder="Enter here"
                secureTextEntry
                value={values.newPassword}
                onChangeText={handleChange('newPassword')}
                maxLength={100}
              />

              <FormikInput
                name="confirmPassword"
                label="Confirm Password"
                placeholder="Enter here"
                secureTextEntry
                value={values.confirmPassword}
                onChangeText={handleChange('confirmPassword')}
                maxLength={100}
              />
              <PrimaryButton
                onPress={handleSubmit}
                title="Submit"
                style={styles.button}
                textStyle={styles.btnText}
              />

              <PrimaryButton
                style={[styles.btnBack, dynamicStyles.btnBack]}
                textStyle={[styles.btnBackText, dynamicStyles.btnBackText]}
                onPress={handleBack}
                title="Back to login"
              />
            </View>
          )}
        </Formik>
      </AuthWrapper>
      {resetPasswordLoading && (
        <ProgressDialog visible={resetPasswordLoading} />
      )}
    </View>
  );
};

export default connect(mapStateToProps)(ResetPasswordScreen);
