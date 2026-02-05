/**
 * Interstitial ad: show after booking. Controlled by appConfig.adsEnabled.
 * Production path uses only env-based unit ID (no test IDs).
 */
import {getInterstitialAdUnitId} from '../constants/ad-ids';
import {getAppConfig} from './app-config-firestore-service';
import Logger from './log-service';

const LOG_TAG = 'admob-interstitial-service';

let InterstitialAd: { createForAdRequest: (id: string) => { load: () => void; show: () => Promise<void>; addAdEventListener: (e: string, fn: () => void) => void } } | null = null;
let AdEventType: { LOADED: string; CLOSED: string } | null = null;

try {
  const Ads = require('react-native-google-mobile-ads');
  InterstitialAd = Ads.InterstitialAd;
  AdEventType = Ads.AdEventType;
} catch {
  // Package not linked or unavailable
}

let interstitialInstance: ReturnType<NonNullable<typeof InterstitialAd>['createForAdRequest']> | null = null;
let pendingShow = false;

function getOrCreateInterstitial(): ReturnType<NonNullable<typeof InterstitialAd>['createForAdRequest']> | null {
  if (!InterstitialAd || !AdEventType) return null;
  const unitId = getInterstitialAdUnitId();
  if (!unitId) return null;
  if (!interstitialInstance) {
    interstitialInstance = InterstitialAd.createForAdRequest(unitId);
    interstitialInstance.addAdEventListener(AdEventType.LOADED, () => {
      if (pendingShow) {
        pendingShow = false;
        interstitialInstance?.show().catch(e => Logger.log(LOG_TAG, e));
      }
    });
    interstitialInstance.addAdEventListener(AdEventType.CLOSED, () => {
      interstitialInstance?.load();
    });
  }
  return interstitialInstance;
}

/**
 * Show interstitial after booking success. No-op if ads disabled or no unit ID. Loads then shows when ready.
 */
export function showInterstitialAfterBooking(): void {
  if (!getAppConfig().adsEnabled) return;
  const ad = getOrCreateInterstitial();
  if (!ad) return;
  pendingShow = true;
  ad.load();
}
