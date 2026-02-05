import {FormikInput, PrimaryButton, ProgressDialog, RNText} from '../../../components';
import AuthWrapper from '../../../components/auth-wrapper';
import {yupSchemas} from '../../../constants';
import {useTheme} from '../../../contexts/theme-context';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {AuthNavParamList} from '../../../routes/param-list';
import {userSignup} from '../../../redux/slice/auth/auth-slice';
import store, {RootState} from '../../../redux/store';
import {Formik, FormikValues} from 'formik';
import React, {memo} from 'react';
import {Keyboard, TouchableOpacity, View} from 'react-native';
import {connect} from 'react-redux';
import {styles} from './style';

interface IProps {
  signupLoading: boolean;
}

const mapStateToProps = (state: RootState) => ({
  signupLoading: state.auth.signupLoading,
});

const RegisterScreen = memo(({signupLoading}: IProps) => {
  const {theme} = useTheme();
  const dispatch = store.store.dispatch;
  const navigation = useNavigation<NativeStackNavigationProp<AuthNavParamList>>();

  const handleSignup = async (values: FormikValues) => {
    Keyboard.dismiss();
    dispatch(
      userSignup({
        username: values.username?.trim(),
        email: values.email?.trim(),
        fullName: values.fullName?.trim(),
        password: values.password,
      }),
    );
  };

  const dynamicStyles = {
    container: {backgroundColor: theme.primaryLight},
    form: {backgroundColor: theme.surface, shadowColor: theme.black},
    title: {color: theme.text},
    subTitle: {color: theme.textTertiary},
    loginLink: {color: theme.primary},
  };

  return (
    <View style={[styles.container, dynamicStyles.container]}>
      <AuthWrapper>
        <Formik
          initialValues={{
            username: '',
            email: '',
            fullName: '',
            password: '',
          }}
          validationSchema={yupSchemas.registerSchema}
          onSubmit={handleSignup}>
          {({handleSubmit, handleChange, values}) => (
            <View style={[styles.form, dynamicStyles.form]}>
              <RNText style={[styles.title, dynamicStyles.title]}>
                Create account
              </RNText>
              <RNText style={[styles.subTitle, dynamicStyles.subTitle]}>
                Join FixIT and get started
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
              />
              <FormikInput
                name="email"
                label="Email"
                placeholder="name@example.com"
                value={values.email}
                onChangeText={handleChange('email')}
                keyboardType="email-address"
                autoCapitalize="none"
                maxLength={100}
              />
              <FormikInput
                name="fullName"
                label="Full Name"
                placeholder="Enter full name"
                value={values.fullName}
                onChangeText={handleChange('fullName')}
                maxLength={100}
              />
              <FormikInput
                name="password"
                label="Password"
                placeholder="Enter password"
                value={values.password}
                onChangeText={handleChange('password')}
                secureTextEntry
                maxLength={100}
              />
              <PrimaryButton
                onPress={handleSubmit}
                title="Create Account"
                style={styles.button}
                textStyle={styles.btnText}
              />
              <TouchableOpacity
                style={styles.loginLinkContainer}
                activeOpacity={1}
                onPress={() => navigation.navigate('Login')}>
                <RNText
                  style={[styles.loginLinkText, dynamicStyles.loginLink]}
                  text="Already have an account? Login"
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

export default connect(mapStateToProps)(RegisterScreen);
