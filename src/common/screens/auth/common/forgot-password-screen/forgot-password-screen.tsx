import {FormikInput, PrimaryButton, ProgressDialog, RNText} from '../../../../components';
import AuthWrapper from '../../../../components/auth-wrapper';
import {yupSchemas} from '../../../../constants';
import {useTheme} from '../../../../contexts/theme-context';
import {useIsFocused} from '@react-navigation/native';
import {setForgotPasswordLoading} from '../../../../redux/slice/auth/auth-slice';
import {setToastMessage} from '../../../../redux/slice/common/toast-message-slice';
import store, {RootState} from '../../../../redux/store';
import {goBack} from '../../../../root-navigation';
import {sendPasswordResetEmail} from '../../../../services';
import {Formik, FormikValues} from 'formik';
import React, {memo, useEffect, useRef} from 'react';
import {Keyboard, View} from 'react-native';
import {connect} from 'react-redux';
import {styles} from './styles';

interface IProps {
  forgotPasswordLoading: boolean;
}

const mapStateToProps = (state: RootState) => {
  return {
    forgotPasswordLoading: state.auth.forgotPasswordLoading,
  };
};

const ForgotPasswordScreen = memo(({forgotPasswordLoading}: IProps) => {
  const {theme} = useTheme();
  const dispatch = store.store.dispatch;
  const isFocused = useIsFocused();
  const formRef = useRef<any>(null);

  useEffect(() => {
    if (isFocused && formRef.current) {
      formRef.current.resetForm();
    }
  }, [isFocused]);

  const handleSendLink = async (values: FormikValues, callBack: Function) => {
    const {email} = values;
    Keyboard.dismiss();
    const e = email?.trim();
    if (!e) return;
    dispatch(setForgotPasswordLoading(true));
    try {
      await sendPasswordResetEmail(e);
      dispatch(setToastMessage('Check your email for the reset link.'));
      goBack();
    } catch (err: unknown) {
      const message =
        err && typeof err === 'object' && 'message' in err
          ? String((err as {message: string}).message)
          : 'Failed to send reset email.';
      dispatch(setToastMessage(message));
    } finally {
      dispatch(setForgotPasswordLoading(false));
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
            email: '',
          }}
          validationSchema={yupSchemas.forgotPasswordSchema}
          onSubmit={(values: FormikValues, {resetForm}) => {
            handleSendLink(values, resetForm);
          }}>
          {({handleSubmit, handleChange, values, errors, touched}) => (
            <View style={[styles.form, dynamicStyles.form]}>
              <RNText style={[styles.title, dynamicStyles.title]}>
                Reset password
              </RNText>
              <RNText style={[styles.subTitle, dynamicStyles.subTitle]}>
                Enter your email and we'll send you a password reset link.
              </RNText>
              <FormikInput
                name="email"
                label="Email address"
                placeholder="Enter email address"
                keyboardType="email-address"
                value={values.email}
                onChangeText={handleChange('email')}
                autoCapitalize="none"
              />

              <PrimaryButton
                style={styles.button}
                textStyle={styles.btnText}
                onPress={handleSubmit}
                title="Send Reset Link"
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

      {forgotPasswordLoading && (
        <ProgressDialog visible={forgotPasswordLoading} />
      )}
    </View>
  );
});

export default connect(mapStateToProps)(ForgotPasswordScreen);
