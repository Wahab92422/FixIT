import { Platform } from 'react-native';
import env from 'react-native-config';

export type AppVariant = 'provider' | 'customer';

const config = {
  BASE_URL: env.BASE_URL ?? '',
  AI_BASE_URL: env.AI_BASE_URL ?? '',
  DICOM_BASE_URL: env.DICOM_BASE_URL ?? '',
  ACCESS_KEY: env.ACCESS_KEY ?? '',
  AI_ACCESS_KEY: env.AI_ACCESS_KEY ?? '',
  GEMINI_API_KEY: env.GEMINI_API_KEY ?? env.AI_ACCESS_KEY ?? '',
  PRODUCTION: env.PRODUCTION === 'true',
  ADMOB_BANNER_ID: env.ADMOB_BANNER_ID ?? '',
  ADMOB_INTERSTITIAL_ID: env.ADMOB_INTERSTITIAL_ID ?? '',
  /** Which app variant to run: 'provider' | 'customer'. Set via .env (e.g. APP_VARIANT=provider). */
  APP_VARIANT: (env.APP_VARIANT ?? Platform.OS == 'ios' ? 'provider' : 'customer') as AppVariant,
};

export default config;
