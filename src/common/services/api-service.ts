import {
  ChangePasswordPayload,
  ForgotPasswordPayload,
  ResetPasswordPayload,
  ResponseType,
  UpdateProfilePayload,
  UserLoginPayload,
  UserLogoutPayload,
  UserSignupPayload,
} from '../types';
import {PayloadType} from '../types/payload-type';
import {endpoints, strings} from '../constants';
import store from '../redux/store';
import {
  ChangePasswordResponse,
  ErrorResponse,
  ForgotPasswordResponse,
  ResetPasswordResponse,
  UpdateProfileResponse,
  UserLoginResponse,
  UserLogoutResponse,
  UserSignupResponse,
} from '../data/models/responses';
import {HelperService} from './helper-service';
import PrefManager from './session-service';
import axios, {AxiosInstance, AxiosRequestConfig, AxiosResponse} from 'axios';
import Logger from './log-service';

//-------------------------------------------

interface AxiosError<T = any> extends Error {
  config: AxiosRequestConfig;
  code?: string;
  request?: any;
  response?: AxiosResponse<T>;
  isAxiosError: boolean;
  error_description?: string;
  toJSON: () => object;
}

//-------------------------------------------

abstract class HttpClient {
  protected readonly axiosInstance: AxiosInstance;

  protected constructor(baseUrl: string) {
    this.axiosInstance = axios.create({
      baseURL: baseUrl,
      responseType: 'json',
      headers: {
        'content-type': 'application/json',
      },
    });

    this._initializeResponseInterceptor =
      this._initializeResponseInterceptor.bind(this);
    this._initializeResponseInterceptor();
  }
  private _initializeResponseInterceptor = () => {
    this.axiosInstance.interceptors.request.use(
      async request => {
        const accessToken = await PrefManager.getString('accessToken');
        const headerToken = `Bearer ${accessToken}`;
        request.headers['Authorization'] = headerToken ?? '';
        request.headers['isMobile'] = true;

        return request;
      },

      async error => Promise.reject(error),
    );

    this.axiosInstance.interceptors.response.use(
      response => response,
      async apiError => {
        const originalConfig = apiError.config;
        if (apiError.response) {
          //   Access Token was expired
          const oldAccessToken = await PrefManager.getString('accessToken');
          if (
            apiError.response.status === 401 &&
            !originalConfig._retry &&
            oldAccessToken
          ) {
            originalConfig._retry = true;
            try {
              const refreshToken = await PrefManager.getString('refreshToken');

              const refreshAxiosInstance = axios.create({
                baseURL: endpoints.API_URL,
                headers: {
                  'content-type': 'application/json',
                },
              });

              const tokenResponse = await refreshAxiosInstance.post(
                `${endpoints.refreshToken}`,
                {
                  refreshToken: refreshToken,
                },
              );

              const newAccessToken = tokenResponse?.data?.token;
              const newRefreshToken = tokenResponse?.data?.refreshToken;
              PrefManager.storeString('accessToken', newAccessToken);
              PrefManager.storeString('refreshToken', newRefreshToken);

              this.axiosInstance.defaults.headers.common[
                'Authorization'
              ] = `Bearer ${newAccessToken}`;
              return this.axiosInstance(originalConfig);
            } catch (error) {
              if (axios.isAxiosError(error)) {
                if (error.response && error.response.data) {
                  if (
                    (error.response.status === 401 &&
                      error.response.data.shouldRelogin) ||
                    strings.Error.InvalidToken
                    //When one user Logedin on diffrent devices at the same time,
                    //The refresh token was cleared after the user logged out from another device.
                  ) {
                    HelperService.getInstance().clearAllStates();
                  }
                  return Promise.reject(error.response.data);
                }
              }
              return Promise.reject(error);
            }
          }

          if (
            apiError.response.status === 401 &&
            apiError.response.data &&
            oldAccessToken
          ) {
            HelperService.getInstance().clearAllStates();
            return Promise.reject(apiError.response.data);
          }
          if (
            apiError.response.status === 400 &&
            apiError.response.data.message === strings.Error.InvalidToken
          ) {
            HelperService.getInstance().clearAllStates();
          }
        }

        return Promise.reject(apiError);
      },
    );
  };
  public get initializeResponseInterceptor() {
    return this._initializeResponseInterceptor;
  }
  public set initializeResponseInterceptor(value) {
    this._initializeResponseInterceptor = value;
  }
}

//-------------------------------------------

type ApiTypes =
  | 'userLogin'
  | 'userSignup'
  | 'userLogout'
  | 'forgotPassword'
  | 'resetPassword'
  | 'changePassword'
  | 'updateProfile';

//-------------------------------------------

export class ApiService extends HttpClient {
  //-----------------------------------------
  private static _instance = new ApiService();
  private constructor() {
    Logger.log('API_URL: ', endpoints.API_URL);
    super(endpoints.API_URL);
  }
  public static getInstance = () => {
    if (!ApiService._instance) {
      ApiService._instance = new ApiService();
    }

    return ApiService._instance;
  };

  //-------------------------------------------
  private handleError = (
    error: AxiosError,
    apiType: ApiTypes,
  ): ErrorResponse => {
    if (error.response) {
      // Request made and server responded
      Logger.log(apiType, error.response.data);
      Logger.log(apiType, error.response.status);
      Logger.log(apiType, error.response.headers);

      const statusCode = error.response.status;

      // If server provides a specific message, use it
      if (error?.response?.data?.message) {
        return new ErrorResponse(
          error?.response?.data?.status || statusCode,
          error?.response?.data?.message,
          false,
        );
      }

      // Handle specific HTTP status codes with localized messages
      const statusCodeKey = statusCode.toString();
      const localizedErrorKey = `${strings.Error.HttpStatusCodes}.${statusCodeKey}`;

      // Return localized error message for the status code
      return new ErrorResponse(statusCode, localizedErrorKey, false);
    } else if (error.request) {
      // The request was made but no response was received
      Logger.log(apiType, error.request);

      // Check for specific network errors
      if (error.request._response) {
        if (error.request._response.includes('Unable to resolve host')) {
          return new ErrorResponse(-2, strings.Error.DnsResolutionError, true);
        } else if (error.request._response.includes('timeout')) {
          return new ErrorResponse(-2, strings.Error.TimeoutError, true);
        } else if (error.request._response.includes('Network request failed')) {
          return new ErrorResponse(
            -2,
            strings.Error.NetworkRequestFailed,
            true,
          );
        }
      }

      // Check for connection timeout or network issues
      if (error.request._timedOut) {
        return new ErrorResponse(-2, strings.Error.ConnectionTimeout, true);
      }

      if (error.request._hasError) {
        return new ErrorResponse(-2, strings.Error.NetworkErrorGeneric, true);
      }

      return new ErrorResponse(-2, strings.Error.NoResponseFromServer, true);
    } else if (error.error_description) {
      // The request was made but error_description
      Logger.log(apiType, error.error_description);
      return new ErrorResponse(-4, error.error_description, false);
    } else {
      Logger.log(apiType, error.message);

      if (error.message == strings.Error.InvalidToken) {
        return new ErrorResponse(401, strings.Error.SessionExpired, false);
      }

      return new ErrorResponse(-3, strings.Error.NetworkError, true);
    }
  };

  //-------------------------------------------------------------------------
  public safeApiCall = async <P extends PayloadType, R extends ResponseType>(
    payload: P,
    apiType: ApiTypes,
  ): Promise<R> => {
    const netInfo = store?.store?.getState()?.netInfo?.isConnected;
    if (!netInfo) {
      // Return or throw a standard no-network error response
      throw new ErrorResponse(-1, strings.Error.InternetUnavailable, false);
    }
    switch (apiType) {
      case 'userLogin': {
        const response = await this.userLogin<UserLoginResponse>(
          payload as UserLoginPayload,
        )
          .then(response => new UserLoginResponse(response?.data))
          .catch((error: AxiosError) => this.handleError(error, apiType));

        if (response instanceof ErrorResponse) throw response;
        else if (
          response instanceof UserLoginResponse &&
          response.status !== 200
        ) {
          throw new ErrorResponse(response.status, response.message, false);
        }

        return response as R;
      }
      case 'userSignup': {
        const response = await this.userSignup<UserSignupResponse>(
          payload as UserSignupPayload,
        )
          .then(response => new UserSignupResponse(response?.data))
          .catch((error: AxiosError) => this.handleError(error, apiType));

        if (response instanceof ErrorResponse) throw response;
        else if (
          response instanceof UserSignupResponse &&
          response.status !== 200
        ) {
          throw new ErrorResponse(response.status, response.message, false);
        }

        return response as R;
      }
      case 'resetPassword': {
        const response = await this.resetPassword<ResetPasswordResponse>(
          payload as ResetPasswordPayload,
        )
          .then(response => new ResetPasswordResponse(response?.data))
          .catch((error: AxiosError) => this.handleError(error, apiType));

        if (response instanceof ErrorResponse) throw response;
        else if (
          response instanceof ResetPasswordResponse &&
          response.status !== 200
        ) {
          throw new ErrorResponse(response.status, response.message, false);
        }

        return response as R;
      }
      case 'userLogout': {
        const response = await this.userLogout<UserLogoutResponse>(
          payload as UserLogoutPayload,
        )
          .then(response => new UserLogoutResponse(response?.data))
          .catch((error: AxiosError) => this.handleError(error, apiType));

        if (response instanceof ErrorResponse) throw response;
        else if (
          response instanceof UserLogoutResponse &&
          response.status !== 200
        ) {
          throw new ErrorResponse(response.status, response.message, false);
        }

        return response as R;
      }
      case 'updateProfile': {
        const response = await this.updateProfile<UpdateProfileResponse>(
          payload as UpdateProfilePayload,
        )
          .then(response => new UpdateProfileResponse(response?.data))
          .catch((error: AxiosError) => this.handleError(error, apiType));

        if (response instanceof ErrorResponse) throw response;
        else if (
          response instanceof UpdateProfileResponse &&
          response.status !== 200
        ) {
          throw new ErrorResponse(response.status, response.message, false);
        }

        return response as R;
      }
      case 'changePassword': {
        const response = await this.changePassword<ChangePasswordResponse>(
          payload as ChangePasswordPayload,
        )
          .then(response => new ChangePasswordResponse(response?.data))
          .catch((error: AxiosError) => this.handleError(error, apiType));

        if (response instanceof ErrorResponse) throw response;
        else if (
          response instanceof ChangePasswordResponse &&
          response.status !== 200
        ) {
          throw new ErrorResponse(response.status, response.message, false);
        }

        return response as R;
      }
      case 'forgotPassword': {
        const response = await this.forgotPassword<ForgotPasswordResponse>(
          payload as ForgotPasswordPayload,
        )
          .then(response => new ForgotPasswordResponse(response?.data))
          .catch((error: AxiosError) => this.handleError(error, apiType));

        if (response instanceof ErrorResponse) throw response;
        else if (
          response instanceof ForgotPasswordResponse &&
          response.status !== 200
        ) {
          throw new ErrorResponse(response.status, response.message, false);
        }

        return response as R;
      }
    }
  };

  //--------------------------------------------------------------------
  private userLogin = async <R>(payload: UserLoginPayload) =>
    this.axiosInstance.post<R>(endpoints.userLogin, {
      username: payload.username,
      password: payload.password,
    });

  //--------------------------------------------------------------------
  private userSignup = async <R>(payload: UserSignupPayload) =>
    this.axiosInstance.post<R>(endpoints.userSignup, {
      username: payload.username,
      email: payload.email,
      fullName: payload.fullName,
      password: payload.password,
    });

  //--------------------------------------------------------------------
  private userLogout = async <R>(payload: UserLogoutPayload) =>
    this.axiosInstance.post<R>(endpoints.userLogout, {
      refreshToken: payload.refreshToken,
    });

  //--------------------------------------------------------------------
  private forgotPassword = async <R>(payload: ForgotPasswordPayload) =>
    this.axiosInstance.post<R>(endpoints.forgotPassword, {
      email: payload.email,
    });
  //--------------------------------------------------------------------
  private changePassword = async <R>(payload: ChangePasswordPayload) => {
    const endpoint = endpoints.changePassword.replace(':id', payload?.userId);
    return this.axiosInstance.put<R>(endpoint, {
      oldPassword: payload.currentPassword,
      newPassword: payload.newPassword,
    });
  };
  //--------------------------------------------------------------------
  private updateProfile = async <R>(payload: UpdateProfilePayload) => {
    const endpoint = endpoints.updateProfile.replace(':id', payload?.userId);
    return this.axiosInstance.put<R>(endpoint, {
      name: payload.fullName,
    });
  };
  //--------------------------------------------------------------------
  private resetPassword = async <R>(payload: ResetPasswordPayload) =>
    this.axiosInstance.post<R>(endpoints.resetPassword, {
      newPassword: payload.newPassword,
    });
}
