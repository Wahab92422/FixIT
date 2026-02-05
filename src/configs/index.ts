import env from 'react-native-config';

const config = {
  BASE_URL: env.BASE_URL ?? '',
  AI_BASE_URL: env.AI_BASE_URL ?? '',
  DICOM_BASE_URL: env.DICOM_BASE_URL ?? '',
  ACCESS_KEY: env.ACCESS_KEY ?? '',
  AI_ACCESS_KEY: env.AI_ACCESS_KEY ?? '',
  GEMINI_API_KEY: env.GEMINI_API_KEY ?? env.AI_ACCESS_KEY ?? '',
  PRODUCTION: env.PRODUCTION === 'true',
};

export default config;
