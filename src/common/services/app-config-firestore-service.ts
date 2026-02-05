/**
 * Firestore-based app config (monetization): fetch on launch, cache in memory and persist.
 * No UI. Consume via getAppConfig() or fetchAppConfig().
 */
import type {AppConfig} from '../data/models/domain';
import {DEFAULT_APP_CONFIG} from '../data/models/domain';
import firestore from '@react-native-firebase/firestore';
import Logger from './log-service';
import SessionService from './session-service';

const COLLECTION = 'config';
const DOC_ID = 'app';
const CACHE_KEY = 'fixit_app_config';
const LOG_TAG = 'app-config-firestore-service';

let memoryCache: AppConfig | null = null;

function fromFirestore(data: Record<string, unknown> | undefined): AppConfig {
  if (!data) return DEFAULT_APP_CONFIG;
  return {
    commissionEnabled: Boolean(data.commissionEnabled),
    commissionPercentage: Number(data.commissionPercentage) || 0,
    adsEnabled: Boolean(data.adsEnabled),
    featuredListingPrice: Number(data.featuredListingPrice) || 0,
  };
}

/**
 * Fetch app config from Firestore, update in-memory cache and persisted cache.
 * Call on app launch. Safe to call multiple times (last write wins).
 */
export async function fetchAppConfig(): Promise<AppConfig> {
  try {
    const doc = await firestore().collection(COLLECTION).doc(DOC_ID).get();
    const config = fromFirestore(doc.data() as Record<string, unknown> | undefined);
    memoryCache = config;
    await SessionService.storeObject(CACHE_KEY, config);
    return config;
  } catch (e) {
    Logger.log(LOG_TAG, e);
    const fallback = memoryCache ?? (await SessionService.getObject(CACHE_KEY, null)) ?? DEFAULT_APP_CONFIG;
    if (!memoryCache) memoryCache = fallback;
    return fallback;
  }
}

/**
 * Return cached app config (sync). Uses in-memory first, then persisted, then defaults.
 * Does not fetch from network. Call fetchAppConfig() on app launch to populate cache.
 */
export function getAppConfig(): AppConfig {
  if (memoryCache) return memoryCache;
  return DEFAULT_APP_CONFIG;
}

/**
 * Hydrate in-memory cache from persisted storage. Call early so getAppConfig() returns last known config before fetch completes.
 */
export async function hydrateAppConfigFromCache(): Promise<AppConfig> {
  const stored = await SessionService.getObject(CACHE_KEY, null);
  const config = stored && typeof stored === 'object' ? fromFirestore(stored as Record<string, unknown>) : DEFAULT_APP_CONFIG;
  if (!memoryCache) memoryCache = config;
  return config;
}
