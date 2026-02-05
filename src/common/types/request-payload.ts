//----------- Api Payloads ------------

export type UserLoginPayload = {
  username: string;
  password: string;
  callBack: Function;
};

export type UserSignupPayload = {
  username: string;
  email: string;
  password: string;
  fullName: string;
};

export type RefreshTokenPayload = {
  refreshToken: string;
};

export type UserLogoutPayload = {
  refreshToken: string;
};
export type ForgotPasswordPayload = {
  email: string;
  callBack: Function;
};
export type ResetPasswordPayload = {
  newPassword: string;
  callBack: Function;
};
export type ChangePasswordPayload = {
  userId: string;
  currentPassword: string;
  newPassword: string;
  callBack: Function;
};
export type UpdateProfilePayload = {
  fullName: string;
  userId: string;
  callBack: Function;
};
