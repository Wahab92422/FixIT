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

export type ResponseType =
  | ErrorResponse
  | ResetPasswordResponse
  | UserLoginResponse
  | UserSignupResponse
  | UserLogoutResponse
  | ChangePasswordResponse
  | UpdateProfileResponse
  | ForgotPasswordResponse;
