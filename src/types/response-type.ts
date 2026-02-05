import {
  ChangePasswordResponse,
  ErrorResponse,
  ForgotPasswordResponse,
  ResetPasswordResponse,
  UpdateProfileResponse,
  UserLoginResponse,
  UserLogoutResponse,
  UserSignupResponse,
} from '@responses';

export type ResponseType =
  | ErrorResponse
  | ResetPasswordResponse
  | UserLoginResponse
  | UserSignupResponse
  | UserLogoutResponse
  | ChangePasswordResponse
  | UpdateProfileResponse
  | ForgotPasswordResponse;
