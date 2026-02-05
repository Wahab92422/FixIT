import {
  ChangePasswordPayload,
  ForgotPasswordPayload,
  RefreshTokenPayload,
  ResetPasswordPayload,
  UpdateProfilePayload,
  UserLoginPayload,
  UserLogoutPayload,
  UserSignupPayload,
} from './request-payload';

export type PayloadType =
  | RefreshTokenPayload
  | ChangePasswordPayload
  | UpdateProfilePayload
  | UserLoginPayload
  | UserLogoutPayload
  | UserSignupPayload
  | ResetPasswordPayload
  | ForgotPasswordPayload;
