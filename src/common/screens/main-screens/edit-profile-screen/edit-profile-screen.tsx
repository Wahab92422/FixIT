import {
  CustomHeader,
  FormikInput,
  PrimaryButton,
  ProgressDialog,
} from '../../../components';
import {yupSchemas} from '../../../constants';
import {useTheme} from '../../../contexts/theme-context';
import {User} from '../../../data/models/domain';
import {updateProfile} from '../../../redux/slice/auth/auth-slice';
import store, {RootState} from '../../../redux/store';
import {Formik, FormikValues} from 'formik';
import React, {useRef} from 'react';
import {Keyboard, View} from 'react-native';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {connect} from 'react-redux';
import {styles} from './style';

interface IProps {
  currentUser?: User;
  updateProfileLoading: boolean;
}

const mapStateToProps = (state: RootState) => {
  return {
    currentUser: state.auth.currentUser,
    updateProfileLoading: state.auth.updateProfileLoading,
  };
};

const EditProfileScreen = ({currentUser, updateProfileLoading}: IProps) => {
  const {theme} = useTheme();
  const formRef = useRef<any>(null);
  const dispatch = store.store.dispatch;

  const handleUpdateProfile = async (
    values: FormikValues,
    callBack: Function,
  ) => {
    const {fullName} = values;
    Keyboard.dismiss();

    const payload = {
      userId: currentUser?.id ?? '',
      fullName: fullName,
      callBack: callBack,
    };

    dispatch(updateProfile(payload));
  };

  const dynamicStyles = {
    container: {backgroundColor: theme.background},
    form: {
      backgroundColor: theme.surface,
      shadowColor: theme.black,
    },
  };

  return (
    <View style={[styles.container, dynamicStyles.container]}>
      <CustomHeader title="Edit Profile" isGoBack />
      <KeyboardAwareScrollView
        style={styles.scroll}
        keyboardShouldPersistTaps={'handled'}
        contentContainerStyle={styles.contentContainerStyle}
        showsVerticalScrollIndicator={false}>
        <Formik
          innerRef={formRef}
          initialValues={{
            fullName: currentUser?.name,
            email: currentUser?.email,
          }}
          validationSchema={yupSchemas.updateProfileSchema}
          onSubmit={(values: FormikValues, {resetForm}) => {
            handleUpdateProfile(values, resetForm);
          }}>
          {({handleSubmit, handleChange, values, errors, touched}) => (
            <View style={[styles.form, dynamicStyles.form]}>
              <FormikInput
                name="email"
                label="Email Address"
                placeholder="Enter here"
                editable={false}
                value={values.email}
                onChangeText={handleChange('email')}
                maxLength={100}
              />

              <FormikInput
                name="fullName"
                label="Full Name"
                placeholder="Enter here"
                value={values.fullName}
                onChangeText={handleChange('fullName')}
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
      {updateProfileLoading && (
        <ProgressDialog visible={updateProfileLoading} />
      )}
    </View>
  );
};

export default connect(mapStateToProps)(EditProfileScreen);
