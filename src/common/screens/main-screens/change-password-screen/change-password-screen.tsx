import {
  CustomHeader,
  FormikInput,
  PrimaryButton,
  ProgressDialog,
} from '../../../components';
import {yupSchemas} from '../../../constants';
import {useTheme} from '../../../contexts/theme-context';
import {User} from '../../../data/models/domain';
import {useIsFocused} from '@react-navigation/native';
import {changePassword} from '../../../redux/slice/auth/auth-slice';
import store, {RootState} from '../../../redux/store';
import {Formik, FormikValues} from 'formik';
import React, {useEffect, useRef} from 'react';
import {Keyboard, View} from 'react-native';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {connect} from 'react-redux';
import {styles} from './style';

interface IProps {
  currentUser?: User;
  changePasswordLoading: boolean;
}

const mapStateToProps = (state: RootState) => {
  return {
    currentUser: state?.auth?.currentUser,
    changePasswordLoading: state?.auth?.changePasswordLoading,
  };
};
const ChangePasswordScreen = ({currentUser, changePasswordLoading}: IProps) => {
  const {theme} = useTheme();
  const formRef = useRef<any>(null);
  const dispatch = store.store.dispatch;
  const isFocused = useIsFocused();

  const handleChangePassword = async (
    values: FormikValues,
    callBack: Function,
  ) => {
    const {currentPassword, newPassword, confirmPassword} = values;
    Keyboard.dismiss();

    const payload = {
      userId: currentUser?.id ?? '',
      currentPassword: currentPassword,
      newPassword: newPassword,
      callBack: callBack,
    };

    dispatch(changePassword(payload));
  };

  useEffect(() => {
    if (isFocused && formRef.current) {
      formRef.current.resetForm();
    }
  }, [isFocused]);

  const dynamicStyles = {
    container: {backgroundColor: theme.background},
    form: {
      backgroundColor: theme.surface,
      shadowColor: theme.black,
    },
  };

  return (
    <View style={[styles.container, dynamicStyles.container]}>
      <CustomHeader title="Change Password" isGoBack />
      <KeyboardAwareScrollView
        style={styles.scroll}
        keyboardShouldPersistTaps={'handled'}
        contentContainerStyle={styles.contentContainerStyle}
        showsVerticalScrollIndicator={false}>
        <Formik
          innerRef={formRef}
          initialValues={{
            currentPassword: '',
            newPassword: '',
            confirmPassword: '',
          }}
          validationSchema={yupSchemas.changePasswordSchema}
          onSubmit={(values: FormikValues, {resetForm}) => {
            handleChangePassword(values, resetForm);
          }}>
          {({handleSubmit, handleChange, values, errors, touched}) => (
            <View style={[styles.form, dynamicStyles.form]}>
              <FormikInput
                name="currentPassword"
                label="Current Password"
                placeholder="Enter your current password"
                secureTextEntry
                value={values.currentPassword}
                onChangeText={handleChange('currentPassword')}
                maxLength={100}
              />

              <FormikInput
                name="newPassword"
                label="New Password"
                placeholder="Enter your new password"
                secureTextEntry
                value={values.newPassword}
                onChangeText={handleChange('newPassword')}
                maxLength={100}
              />

              <FormikInput
                name="confirmPassword"
                label="Confirm Password"
                placeholder="Re-enter your new password"
                secureTextEntry
                value={values.confirmPassword}
                onChangeText={handleChange('confirmPassword')}
                maxLength={100}
              />

              <PrimaryButton
                onPress={handleSubmit}
                title="Update"
                style={styles.button}
                textStyle={styles.btnText}
              />
            </View>
          )}
        </Formik>
      </KeyboardAwareScrollView>
      {changePasswordLoading && (
        <ProgressDialog visible={changePasswordLoading} />
      )}
    </View>
  );
};

export default connect(mapStateToProps)(ChangePasswordScreen);
