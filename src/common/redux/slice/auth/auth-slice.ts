import {
  ChangePasswordPayload,
  ForgotPasswordPayload,
  RequestStatus,
  ResetPasswordPayload,
  UpdateProfilePayload,
  UserLoginPayload,
  UserLogoutPayload,
  UserSignupPayload,
} from '../../../types';
import {ScreenEnum} from '../../../constants';
import {User} from '../../../data/models/domain';
import {UserDtoMapper} from '../../../data/mappers';
import {AuthState, RejectState} from '../../states';
import {createAsyncThunk, createSlice, type PayloadAction} from '@reduxjs/toolkit';
import {
  ChangePasswordResponse,
  ErrorResponse,
  ForgotPasswordResponse,
  ResetPasswordResponse,
  UpdateProfileResponse,
  UserLoginResponse,
  UserLogoutResponse,
  UserSignupResponse,
} from '../../../data/models/responses';
import {ApiService, HelperService, PrefManager} from '../../../services';
import {goBack, navigate} from '../../../root-navigation';
import {setToastMessage} from '../common/toast-message-slice';

//---------------------------------------
const userDtoMapper = new UserDtoMapper();
//---------------------------------------

export const userLogin = createAsyncThunk<
  User | undefined,
  UserLoginPayload,
  RejectState
>(
  'userLogin',
  async (payload: UserLoginPayload, {rejectWithValue, dispatch}) => {
    const response = await ApiService.getInstance()
      .safeApiCall<UserLoginPayload, UserLoginResponse>(payload, 'userLogin')
      .then(response => response)
      .catch((error: ErrorResponse) => error);

    if (response.status !== 200 || response instanceof ErrorResponse) {
      dispatch(setToastMessage(response?.message));
      return rejectWithValue((response as ErrorResponse).toJson());
    }
    const user = userDtoMapper.mapToDomainModel(response?.data);
    PrefManager.storeString('accessToken', user?.accessToken);
    PrefManager.storeString('refreshToken', user?.refreshToken);

    payload?.callBack && payload?.callBack();

    if (user?.isReset) {
      dispatch(setToastMessage(response?.message));
      navigate(ScreenEnum.ResetPassword, {userInfo: user});
    } else {
      return user;
    }

    return undefined;
  },
);

//---------------------------------------------------------------

export const resetPassword = createAsyncThunk<
  undefined,
  ResetPasswordPayload,
  RejectState
>(
  'resetPassword',
  async (payload: ResetPasswordPayload, {rejectWithValue, dispatch}) => {
    const response = await ApiService.getInstance()
      .safeApiCall<ResetPasswordPayload, ResetPasswordResponse>(
        payload,
        'resetPassword',
      )
      .then(response => response)
      .catch((error: ErrorResponse) => error);

    if (response.status !== 200 || response instanceof ErrorResponse) {
      dispatch(setToastMessage(response?.message));
      return rejectWithValue((response as ErrorResponse).toJson());
    }
    PrefManager.clearKey('accessToken');
    PrefManager.clearKey('refreshToken');
    dispatch(setToastMessage(response?.message));
    goBack();
    return undefined;
  },
);

//---------------------------------------------------------------
export const userSignup = createAsyncThunk<
  undefined,
  UserSignupPayload,
  RejectState
>(
  'userSignup',
  async (payload: UserSignupPayload, {rejectWithValue, dispatch}) => {
    const response = await ApiService.getInstance()
      .safeApiCall<UserSignupPayload, UserSignupResponse>(payload, 'userSignup')
      .then(response => response)
      .catch((error: ErrorResponse) => error);

    if (response.status !== 200 || response instanceof ErrorResponse) {
      dispatch(setToastMessage(response?.message));
      return rejectWithValue((response as ErrorResponse).toJson());
    }
    dispatch(setToastMessage('Account created. Please sign in.'));
    navigate(ScreenEnum.Login);
    return undefined;
  },
);

//---------------------------------------------------------------
export const userLogout = createAsyncThunk<
  undefined,
  UserLogoutPayload,
  RejectState
>(
  'userLogout',
  async (payload: UserLogoutPayload, {rejectWithValue, dispatch}) => {
    const response = await ApiService.getInstance()
      .safeApiCall<UserLogoutPayload, UserLogoutResponse>(payload, 'userLogout')
      .then(response => response)
      .catch((error: ErrorResponse) => error);

    if (response.status !== 200 || response instanceof ErrorResponse) {
      HelperService.getInstance()?.clearAllStates();
      return rejectWithValue((response as ErrorResponse).toJson());
    }

    if (response.status === RequestStatus.SUCCESS) {
      dispatch(setToastMessage(response?.message));
    }
    HelperService.getInstance()?.clearAllStates();

    return undefined;
  },
);

//---------------------------------------------------------------
export const forgotPassword = createAsyncThunk<
  undefined,
  ForgotPasswordPayload,
  RejectState
>(
  'forgotPassword',
  async (payload: ForgotPasswordPayload, {rejectWithValue, dispatch}) => {
    const response = await ApiService.getInstance()
      .safeApiCall<ForgotPasswordPayload, ForgotPasswordResponse>(
        payload,
        'forgotPassword',
      )
      .then(response => response)
      .catch((error: ErrorResponse) => error);

    if (response.status !== 200 || response instanceof ErrorResponse) {
      dispatch(setToastMessage(response?.message));
      return rejectWithValue((response as ErrorResponse).toJson());
    }

    if (response.status === RequestStatus.SUCCESS) {
      dispatch(setToastMessage(response?.message));
      goBack();
    }

    return undefined;
  },
);

//---------------------------------------------------------------
export const updateProfile = createAsyncThunk<
  undefined,
  UpdateProfilePayload,
  RejectState
>(
  'updateProfile',
  async (payload: UpdateProfilePayload, {rejectWithValue, dispatch}) => {
    const response = await ApiService.getInstance()
      .safeApiCall<UpdateProfilePayload, UpdateProfileResponse>(
        payload,
        'updateProfile',
      )
      .then(response => response)
      .catch((error: ErrorResponse) => error);

    if (response.status !== 200 || response instanceof ErrorResponse) {
      dispatch(setToastMessage(response?.message));
      return rejectWithValue((response as ErrorResponse).toJson());
    }

    if (response.status === RequestStatus.SUCCESS) {
      dispatch(updateCurrentUser({fullName: payload?.fullName}));
      dispatch(setToastMessage(response?.message));
      payload?.callBack && payload?.callBack();
      goBack();
    }

    return undefined;
  },
);
//---------------------------------------------------------------
export const changePassword = createAsyncThunk<
  undefined,
  ChangePasswordPayload,
  RejectState
>(
  'changePassword',
  async (payload: ChangePasswordPayload, {rejectWithValue, dispatch}) => {
    const response = await ApiService.getInstance()
      .safeApiCall<ChangePasswordPayload, ChangePasswordResponse>(
        payload,
        'changePassword',
      )
      .then(response => response)
      .catch((error: ErrorResponse) => error);

    if (response.status !== 200 || response instanceof ErrorResponse) {
      dispatch(setToastMessage(response?.message));
      return rejectWithValue((response as ErrorResponse).toJson());
    }

    if (response.status === RequestStatus.SUCCESS) {
      dispatch(setToastMessage(response?.message));
      goBack();
    }

    return undefined;
  },
);

const initialState: AuthState = {
  currentUser: undefined,
  loginLoading: false,
  signupLoading: false,
  forgotPasswordLoading: false,
  resetPasswordLoading: false,
  changePasswordLoading: false,
  updateProfileLoading: false,
  logoutLoading: false,
};

//-----------------------------
const authSlice = createSlice({
  name: 'authSlice',
  initialState: initialState,
  reducers: {
    setCurrentUser: (state, action: PayloadAction<User | undefined>) => {
      state.currentUser = action.payload;
    },
    updateCurrentUser: (state, action: PayloadAction<{fullName: string}>) => {
      const {fullName} = action.payload;
      if (state.currentUser) {
        state.currentUser = {...state.currentUser, name: fullName};
      }
    },
    setLoginLoading: (state, action: PayloadAction<boolean>) => {
      state.loginLoading = action.payload;
    },
    setForgotPasswordLoading: (state, action: PayloadAction<boolean>) => {
      state.forgotPasswordLoading = action.payload;
    },
    setChangePasswordLoading: (state, action: PayloadAction<boolean>) => {
      state.changePasswordLoading = action.payload;
    },
    setUpdateProfileLoading: (state, action: PayloadAction<boolean>) => {
      state.updateProfileLoading = action.payload;
    },
    setResetPasswordLoading: (state, action: PayloadAction<boolean>) => {
      state.resetPasswordLoading = action.payload;
    },
    setLogoutLoading: (state, action: PayloadAction<boolean>) => {
      state.logoutLoading = action.payload;
    },
    clearAllAuthStates: state => {
      state.currentUser = initialState.currentUser;
      state.loginLoading = initialState.loginLoading;
      state.signupLoading = initialState.signupLoading;
      state.forgotPasswordLoading = initialState.forgotPasswordLoading;
      state.logoutLoading = initialState.logoutLoading;
      state.changePasswordLoading = initialState.changePasswordLoading;
      state.updateProfileLoading = initialState.updateProfileLoading;
      state.resetPasswordLoading = initialState.resetPasswordLoading;
    },
  },
  extraReducers(builder) {
    builder.addCase(userLogin.pending, state => ({
      ...state,
      loginLoading: true,
    }));
    builder.addCase(userLogin.rejected, (state, {payload}) => {
      return {
        ...state,
        loginLoading: false,
      };
    });

    builder.addCase(userLogin.fulfilled, (state, {payload}) => {
      return {
        ...state,
        loginLoading: false,
        currentUser: payload,
      };
    });

    builder.addCase(userLogout.pending, state => ({
      ...state,
      logoutLoading: true,
    }));
    builder.addCase(userLogout.rejected, (state, {payload}) => {
      return {
        ...state,
        logoutLoading: false,
      };
    });
    builder.addCase(userLogout.fulfilled, (state, {payload}) => {
      return {
        ...state,
        logoutLoading: false,
      };
    });

    builder.addCase(forgotPassword.pending, state => ({
      ...state,
      forgotPasswordLoading: true,
    }));
    builder.addCase(forgotPassword.rejected, (state, {payload}) => {
      return {
        ...state,
        forgotPasswordLoading: false,
      };
    });
    builder.addCase(forgotPassword.fulfilled, (state, {payload}) => {
      return {
        ...state,
        forgotPasswordLoading: false,
      };
    });

    builder.addCase(resetPassword.pending, state => ({
      ...state,
      resetPasswordLoading: true,
    }));
    builder.addCase(resetPassword.rejected, (state, {payload}) => {
      return {
        ...state,
        resetPasswordLoading: false,
      };
    });
    builder.addCase(resetPassword.fulfilled, (state, {payload}) => {
      return {
        ...state,
        resetPasswordLoading: false,
      };
    });

    builder.addCase(updateProfile.pending, state => ({
      ...state,
      updateProfileLoading: true,
    }));
    builder.addCase(updateProfile.rejected, (state, {payload}) => {
      return {
        ...state,
        updateProfileLoading: false,
      };
    });
    builder.addCase(updateProfile.fulfilled, (state, {payload}) => {
      return {
        ...state,
        updateProfileLoading: false,
      };
    });

    builder.addCase(changePassword.pending, state => ({
      ...state,
      changePasswordLoading: true,
    }));
    builder.addCase(changePassword.rejected, (state, {payload}) => {
      return {
        ...state,
        changePasswordLoading: false,
      };
    });
    builder.addCase(changePassword.fulfilled, (state, {payload}) => {
      return {
        ...state,
        changePasswordLoading: false,
      };
    });

    builder.addCase(userSignup.pending, state => ({
      ...state,
      signupLoading: true,
    }));
    builder.addCase(userSignup.rejected, state => ({
      ...state,
      signupLoading: false,
    }));
    builder.addCase(userSignup.fulfilled, state => ({
      ...state,
      signupLoading: false,
    }));
  },
});

const authReducer = authSlice.reducer;
export const {
  setCurrentUser,
  updateCurrentUser,
  setLoginLoading,
  setResetPasswordLoading,
  setForgotPasswordLoading,
  setLogoutLoading,
  setChangePasswordLoading,
  setUpdateProfileLoading,
  clearAllAuthStates,
} = authSlice.actions;
export default authReducer;
