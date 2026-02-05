import { useIsFocused, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Formik, FormikValues } from 'formik';
import React, { memo, useEffect, useRef } from 'react';
import { Keyboard, TouchableOpacity, View } from 'react-native';
import { connect } from 'react-redux';
import { FormikInput, PrimaryButton, ProgressDialog, RNText } from '../../../../components';
import AuthWrapper from '../../../../components/auth-wrapper';
import { ScreenEnum, yupSchemas } from '../../../../constants';
import { useTheme } from '../../../../contexts/theme-context';
import { User } from '../../../../data/models/domain';
import {
  clearAllAuthStates,
  setCurrentUser,
  setLoginLoading,
  setOnboardingComplete,
} from '../../../../redux/slice/auth/auth-slice';
import { setToastMessage } from '../../../../redux/slice/common/toast-message-slice';
import store, { RootState } from '../../../../redux/store';
import { navigate } from '../../../../root-navigation';
import { AuthNavParamList } from '../../../../routes/param-list';
import { getProviderByUserId, signInWithEmailAndPassword } from '../../../../services';
import { styles } from './style';

function providerToUser(id: string, fullName: string, email: string): User {
  return {
    id,
    name: fullName,
    email,
    username: email,
    role: 'provider',
    status: 'active',
    isReset: false,
    createdAt: '',
    resetToken: '',
    resetTokenExpiry: '',
    lastLogin: true,
    accessToken: 'firebase',
    refreshToken: 'firebase',
  };
}

interface IProps {
  loginLoading: boolean;
}

const mapStateToProps = (state: RootState) => {
  return {
    loginLoading: state.auth.loginLoading,
  };
};

const LoginScreen = memo(({ loginLoading }: IProps) => {
  const { theme } = useTheme();
  const dispatch = store.store.dispatch;
  const navigation = useNavigation<NativeStackNavigationProp<AuthNavParamList>>();
  const isFocused = useIsFocused();
  const formRef = useRef<any>(null);

  useEffect(() => {
    dispatch(clearAllAuthStates());
  }, []);

  useEffect(() => {
    if (isFocused && formRef.current) {
      formRef.current.resetForm();
    }
  }, [isFocused]);

  const handleLogin = async (values: FormikValues, callBack: Function) => {
    const { username, password } = values;
    Keyboard.dismiss();
    const email = username?.trim();
    if (!email || !password) return;
    dispatch(setLoginLoading(true));
    try {
      const { user } = await signInWithEmailAndPassword(email, password);
      const uid = user?.uid ?? '';
      const profile = await getProviderByUserId(uid);
      if (!profile) {
        dispatch(setToastMessage('Provider profile not found.'));
        return;
      }
      const appUser = providerToUser(profile.id, profile.fullName, profile.email);
      dispatch(setCurrentUser(appUser));
      dispatch(setOnboardingComplete(profile.onboardingComplete ?? false));
      callBack?.();
    } catch (e: unknown) {
      const message =
        e && typeof e === 'object' && 'message' in e
          ? String((e as { message: string }).message)
          : 'Sign in failed. Please try again.';
      dispatch(setToastMessage(message));
    } finally {
      dispatch(setLoginLoading(false));
    }
  };

  const dynamicStyles = {
    container: { backgroundColor: theme.primaryLight },
    form: {
      backgroundColor: theme.surface,
      shadowColor: theme.black,
    },
    title: { color: theme.text },
    subTitle: { color: theme.textTertiary },
    forgotPasswordText: { color: theme.primaryLight },
  };

  return (
    <View style={[styles.container, dynamicStyles.container]}>
      <AuthWrapper>
        <Formik
          innerRef={formRef}
          initialValues={{
            username: '',
            password: '',
          }}
          validationSchema={yupSchemas.loginSchema}
          onSubmit={(values: FormikValues, { resetForm }) => {
            handleLogin(values, resetForm);
          }}>
          {({ handleSubmit, handleChange, values, errors, touched }) => (
            <View style={[styles.form, dynamicStyles.form]}>
              <RNText style={[styles.title, dynamicStyles.title]}>Sign in</RNText>
              <RNText style={[styles.subTitle, dynamicStyles.subTitle]}>
                Sign in to your FixIT account
              </RNText>
              <FormikInput
                name="username"
                label="Username"
                placeholder="Enter username"
                value={values.username}
                onChangeText={handleChange('username')}
                autoCapitalize="none"
                maxLength={100}
                containerStyle={styles.inputContainer}
                keyboardType="default"
              />

              <FormikInput
                name="password"
                label="Password"
                placeholder="Enter password"
                secureTextEntry
                value={values.password}
                onChangeText={handleChange('password')}
                maxLength={100}
              />

              <TouchableOpacity
                style={styles.forgotPasswordContainer}
                activeOpacity={1}
                onPress={() => navigate(ScreenEnum.ForgotPassword)}>
                <RNText
                  style={[styles.forgotPasswordText, dynamicStyles.forgotPasswordText]}
                  text={'Forgot password?'}
                />
              </TouchableOpacity>

              <PrimaryButton
                onPress={handleSubmit}
                title="Sign In"
                style={styles.button}
                textStyle={styles.btnText}
              />
              <TouchableOpacity
                style={styles.registerLinkContainer}
                activeOpacity={1}
                onPress={() => navigation.navigate(ScreenEnum.RegisterProvider)}>
                <RNText
                  style={[styles.registerLinkText, { color: theme.primary }]}
                  text="Don't have an account? Sign up"
                />
              </TouchableOpacity>
            </View>
          )}
        </Formik>
      </AuthWrapper>
      {loginLoading && <ProgressDialog visible={loginLoading} />}
    </View>
  );
});

export default connect(mapStateToProps)(LoginScreen);
