import React from 'react';
import config from '../../configs';
import CustomerAuthNav from './customer-auth.routes';
import ProviderAuthNav from './provider-auth.routes';

/**
 * Renders customer or provider auth flow based on APP_VARIANT (config).
 */
const AuthNav: React.FC = () => {
  return config.APP_VARIANT === 'provider' ? <ProviderAuthNav /> : <CustomerAuthNav />;
};

export default AuthNav;
