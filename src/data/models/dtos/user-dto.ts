export type UserDto = {
  id: string;
  name: string;
  email: string;
  username: string;
  role: string;
  status: string;
  isReset: boolean;
  createdAt: string;
  resetToken: string;
  resetTokenExpiry: string;
  lastLogin: boolean;

  accessToken: string;
  refreshToken: string;
};
