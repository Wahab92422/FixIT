import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Formik, FormikValues } from 'formik';
import React, { memo } from 'react';
import { Keyboard, TouchableOpacity, View } from 'react-native';
import { connect } from 'react-redux';
import { FormikInput, PrimaryButton, ProgressDialog, RNText } from '../../../../components';
import AuthWrapper from '../../../../components/auth-wrapper';
import { ScreenEnum, yupSchemas } from '../../../../constants';
import { useTheme } from '../../../../contexts/theme-context';
import { User } from '../../../../data/models/domain';
import { setCurrentUser, setSignupLoading } from '../../../../redux/slice/auth/auth-slice';
import { setToastMessage } from '../../../../redux/slice/common/toast-message-slice';
import store, { RootState } from '../../../../redux/store';
import { AuthNavParamList } from '../../../../routes/param-list';
import { createProviderProfile, createUserWithEmailAndPassword } from '../../../../services';
import { styles } from './styles';

/** Parse "Electrician, Plumber" or "Electrician\nPlumber" into trimmed string[]. */
function parseServicesInput(value: string): string[] {
  if (!value?.trim()) return [];
  return value
    .split(/[,\n]+/)
    .map(s => s.trim())
    .filter(Boolean);
}

interface IProps {
  signupLoading: boolean;
}

const mapStateToProps = (state: RootState) => ({
  signupLoading: state.auth.signupLoading,
});

const RegisterProviderScreen = memo(({ signupLoading }: IProps) => {
  const { theme } = useTheme();
  const navigation = useNavigation<NativeStackNavigationProp<AuthNavParamList>>();
  const dispatch = store.store.dispatch;

  const handleRegister = async (values: FormikValues) => {
    Keyboard.dismiss();
    const { email, fullName, phoneNumber, city, area, services, experienceYears, password } =
      values;
    const servicesList = parseServicesInput((services as string) || '');
    if (servicesList.length === 0) {
      dispatch(setToastMessage('Enter at least one service.'));
      return;
    }
    dispatch(setSignupLoading(true));
    try {
      const userId = await createUserWithEmailAndPassword(
        (email as string).trim(),
        password as string,
      );
      const uid = userId;
      await createProviderProfile({
        uid,
        fullName: (fullName as string).trim(),
        phoneNumber: (phoneNumber as string).trim(),
        email: (email as string).trim(),
        city: (city as string).trim(),
        area: (area as string)?.trim() || undefined,
        services: servicesList,
        experienceYears: Number(experienceYears) || 0,
      });
      const minimalUser: User = {
        id: uid,
        name: (fullName as string).trim(),
        email: (email as string).trim(),
        username: (email as string).trim(),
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
      dispatch(setCurrentUser(minimalUser));
      dispatch(setToastMessage('Account created. Welcome!'));
    } catch (e: unknown) {
      const message =
        e && typeof e === 'object' && 'message' in e
          ? String((e as { message: string }).message)
          : 'Registration failed. Please try again.';
      dispatch(setToastMessage(message));
    } finally {
      dispatch(setSignupLoading(false));
    }
  };

  const dynamicStyles = {
    container: { backgroundColor: theme.primaryLight },
    form: { backgroundColor: theme.surface, shadowColor: theme.black },
    title: { color: theme.text },
    subTitle: { color: theme.textTertiary },
    loginLink: { color: theme.primary },
  };

  return (
    <View style={[styles.container, dynamicStyles.container]}>
      <AuthWrapper>
        <Formik
          initialValues={{
            email: '',
            fullName: '',
            phoneNumber: '',
            city: '',
            area: '',
            services: '',
            experienceYears: '',
            password: '',
            confirmPassword: '',
          }}
          validationSchema={yupSchemas.registerProviderSchema}
          onSubmit={handleRegister}>
          {({ handleSubmit, handleChange, values }) => (
            <View style={[styles.form, dynamicStyles.form]}>
              <RNText style={[styles.title, dynamicStyles.title]}>Create provider account</RNText>
              <RNText style={[styles.subTitle, dynamicStyles.subTitle]}>
                Sign up to offer your services
              </RNText>
              <FormikInput
                name="fullName"
                label="Full name"
                placeholder="Enter full name"
                value={values.fullName}
                onChangeText={handleChange('fullName')}
                containerStyle={styles.inputContainer}
              />
              <FormikInput
                name="email"
                label="Email"
                placeholder="name@example.com"
                value={values.email}
                onChangeText={handleChange('email')}
                keyboardType="email-address"
                autoCapitalize="none"
              />
              <FormikInput
                name="phoneNumber"
                label="Phone number"
                placeholder="e.g. +92 300 1234567"
                value={values.phoneNumber}
                onChangeText={handleChange('phoneNumber')}
                keyboardType="phone-pad"
              />
              <FormikInput
                name="city"
                label="City"
                placeholder="e.g. Lahore, Karachi"
                value={values.city}
                onChangeText={handleChange('city')}
              />
              <FormikInput
                name="area"
                label="Area (optional)"
                placeholder="e.g. DHA, Gulberg"
                value={values.area}
                onChangeText={handleChange('area')}
              />
              <FormikInput
                name="services"
                label="Services"
                placeholder="e.g. Electrician, Plumber (comma-separated)"
                value={values.services}
                onChangeText={handleChange('services')}
              />
              <FormikInput
                name="experienceYears"
                label="Years of experience"
                placeholder="e.g. 5"
                value={values.experienceYears}
                onChangeText={handleChange('experienceYears')}
                keyboardType="number-pad"
              />
              <FormikInput
                name="password"
                label="Password"
                placeholder="Min 8 characters"
                value={values.password}
                onChangeText={handleChange('password')}
                secureTextEntry
              />
              <FormikInput
                name="confirmPassword"
                label="Confirm password"
                placeholder="Re-enter password"
                value={values.confirmPassword}
                onChangeText={handleChange('confirmPassword')}
                secureTextEntry
              />
              <PrimaryButton
                onPress={handleSubmit}
                title="Create account"
                style={styles.button}
                textStyle={styles.btnText}
              />
              <TouchableOpacity
                style={styles.loginLinkContainer}
                activeOpacity={1}
                onPress={() => navigation.navigate(ScreenEnum.Login)}>
                <RNText
                  style={[styles.loginLinkText, dynamicStyles.loginLink]}
                  text="Already have an account? Sign in"
                />
              </TouchableOpacity>
            </View>
          )}
        </Formik>
      </AuthWrapper>
      {signupLoading && <ProgressDialog visible={signupLoading} />}
    </View>
  );
});

export default connect(mapStateToProps)(RegisterProviderScreen);
