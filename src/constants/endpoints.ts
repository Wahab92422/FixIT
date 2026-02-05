import appConfigs from '@app-configs';
//auth
export const userLogin = 'auth/login';
export const userSignup = 'auth/register';
export const userLogout = 'auth/logout';
export const refreshToken = 'auth/refresh';
export const forgotPassword = 'auth/forgot-password';
export const resetPassword = 'auth/reset-password';

//main
export const changePassword = 'users/:id/password';
export const updateProfile = 'users/:id/profile';

export const BASE_URL = appConfigs.BASE_URL;
export const AI_BASE_URL = appConfigs.AI_BASE_URL;
// export const BASE_URL = 'https://knotty-photoelectrically-zelma.ngrok-free.dev';
export const API_URL = `${BASE_URL}/api/`;
