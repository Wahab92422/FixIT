/**
 * Ad unit IDs for Google AdMob.
 * Production paths use only env IDs. Test IDs are used only in __DEV__ so they never appear in production builds.
 */
import config from '../configs';

/** Banner unit ID: test in dev, env in production. Production path never receives test ID. */
export function getBannerAdUnitId(): string {
  if (__DEV__) {
    return 'ca-app-pub-3940256099942544/6300978111'; // Google sample banner
  }
  return config.ADMOB_BANNER_ID ?? '';
}

/** Interstitial unit ID: test in dev, env in production. Production path never receives test ID. */
export function getInterstitialAdUnitId(): string {
  if (__DEV__) {
    return 'ca-app-pub-3940256099942544/1033173712'; // Google sample interstitial
  }
  return config.ADMOB_INTERSTITIAL_ID ?? '';
}
