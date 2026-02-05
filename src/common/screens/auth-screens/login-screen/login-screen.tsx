import {FormikInput, PrimaryButton, ProgressDialog, RNText} from '../../../components';
import AuthWrapper from '../../../components/auth-wrapper';
import config from '../../../configs';
import {ScreenEnum, yupSchemas} from '../../../constants';
import {useTheme} from '../../../contexts/theme-context';
import {useIsFocused} from '@react-navigation/native';
import {clearAllAuthStates, userLogin} from '../../../redux/slice/auth/auth-slice';
import store, {RootState} from '../../../redux/store';
import {Formik, FormikValues} from 'formik';
import React, {memo, useEffect, useRef} from 'react';
import {Keyboard, TouchableOpacity, View} from 'react-native';
import {connect} from 'react-redux';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {AuthNavParamList} from '../../../routes/param-list';
import {navigate} from '../../../root-navigation';
import {styles} from './style';

//-----------------------------------------------------
interface IProps {
  loginLoading: boolean;
}

//-----------------------------------------------------
const mapStateToProps = (state: RootState) => {
  return {
    loginLoading: state.auth.loginLoading,
  };
};

//-----------------------------------------------------
const LoginScreen = memo(({loginLoading}: IProps) => {
  const {theme} = useTheme();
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
    const {username, password} = values;
    Keyboard.dismiss();

    const payload = {
      username: username?.trim(),
      password: password,
      callBack: callBack,
    };

    dispatch(userLogin(payload));
  };

  const dynamicStyles = {
    container: {backgroundColor: theme.primaryLight},
    form: {
      backgroundColor: theme.surface,
      shadowColor: theme.black,
    },
    title: {color: theme.text},
    subTitle: {color: theme.textTertiary},
    forgotPasswordText: {color: theme.primaryLight},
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
          onSubmit={(values: FormikValues, {resetForm}) => {
            handleLogin(values, resetForm);
          }}>
          {({handleSubmit, handleChange, values, errors, touched}) => (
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
                  style={[
                    styles.forgotPasswordText,
                    dynamicStyles.forgotPasswordText,
                  ]}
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
                onPress={() =>
                  navigation.navigate(
                    config?.APP_VARIANT === 'provider'
                      ? ScreenEnum.RegisterProvider
                      : ScreenEnum.RegisterCustomer,
                  )
                }>
                <RNText
                  style={[styles.registerLinkText, {color: theme.primary}]}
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
