import createContextHook from "@nkzw/create-context-hook";
import { useCallback, useEffect, useMemo, useState } from "react";
import { requestAttIfNeeded } from "@/services/att";
import {
  hasSeenNotificationOnboarding,
  markNotificationOnboardingSeen,
  requestNotificationPermissionIfNeeded,
  setupNotificationHandler,
  syncDailyVerseNotification,
} from "@/services/notifications";
import { maybeRequestRatePrompt } from "@/services/rate";

export const [StartupProvider, useStartup] = createContextHook(() => {
  const [adsReady, setAdsReady] = useState(false);
  const [showNotifModal, setShowNotifModal] = useState(false);
  const [startupChecked, setStartupChecked] = useState(false);

  useEffect(() => {
    setupNotificationHandler();
    void (async () => {
      const seenOnboarding = await hasSeenNotificationOnboarding();
      if (!seenOnboarding) {
        setShowNotifModal(true);
      }
      setStartupChecked(true);
    })();
  }, []);

  useEffect(() => {
    if (!startupChecked || showNotifModal) return;

    let cancelled = false;
    let initOk = false;

    void (async () => {
      try {
        await requestAttIfNeeded();

        const { default: mobileAds } = await import("react-native-google-mobile-ads");
        await mobileAds().initialize();
        initOk = true;
      } catch (e) {
        console.log("[FF startup] optional init failed", e);
      }

      if (!cancelled) setAdsReady(initOk);

      try {
        await maybeRequestRatePrompt();
      } catch (e) {
        console.log("[FF startup] rate prompt failed", e);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [startupChecked, showNotifModal]);

  const handleNotifAllow = useCallback(async () => {
    setShowNotifModal(false);
    await markNotificationOnboardingSeen();
    const granted = await requestNotificationPermissionIfNeeded();
    if (granted) {
      await syncDailyVerseNotification(true);
    }
  }, []);

  const handleNotifSkip = useCallback(async () => {
    setShowNotifModal(false);
    await markNotificationOnboardingSeen();
  }, []);

  return useMemo(
    () => ({
      adsReady,
      showNotifModal,
      startupChecked,
      handleNotifAllow,
      handleNotifSkip,
    }),
    [adsReady, showNotifModal, startupChecked, handleNotifAllow, handleNotifSkip],
  );
});
