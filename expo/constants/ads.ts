import { Platform } from "react-native";
import { TestIds } from "react-native-google-mobile-ads";

/**
 * Ad configuration.
 *
 * IMPORTANT: Keep USE_TEST_ADS = true for local/Xcode test builds.
 * Production App Store builds must set USE_TEST_ADS to false (or rely on __DEV__ only).
 */
export const USE_TEST_ADS = true;

export const IOS_ADMOB_APP_ID = "ca-app-pub-3002325591150738~8126394001";
export const ANDROID_ADMOB_APP_ID = "ca-app-pub-3002325591150738~1470958800";

const PRODUCTION_IOS_BANNER = "ca-app-pub-3002325591150738/9603127201";
const PRODUCTION_ANDROID_BANNER = "ca-app-pub-3002325591150738/2947692003";

function googleTestBannerId(): string {
  return TestIds.BANNER || "ca-app-pub-3940256099942544/2934735716";
}

export const IOS_BANNER_AD_UNIT_ID = USE_TEST_ADS
  ? googleTestBannerId()
  : PRODUCTION_IOS_BANNER;

export const ANDROID_BANNER_AD_UNIT_ID = USE_TEST_ADS
  ? googleTestBannerId()
  : PRODUCTION_ANDROID_BANNER;

export function getBannerAdUnitId(): string {
  const unitId = Platform.select({
    ios: IOS_BANNER_AD_UNIT_ID,
    android: ANDROID_BANNER_AD_UNIT_ID,
  });
  if (!unitId) {
    return googleTestBannerId();
  }
  return unitId;
}
