import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import React, { useCallback, useEffect } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import NotificationOnboardingModal from "@/components/NotificationOnboardingModal";
import { AppProvider } from "@/providers/AppProvider";
import { MonetizationProvider } from "@/providers/MonetizationProvider";
import { SettingsProvider, useSettings } from "@/providers/SettingsProvider";
import { StartupProvider, useStartup } from "@/providers/StartupProvider";
import {
  refreshDailyVerseNotificationIfEnabled,
} from "@/services/notifications";

void SplashScreen.preventAutoHideAsync().catch(() => {});

const queryClient = new QueryClient();

function RootLayoutNav() {
  return (
    <Stack screenOptions={{ headerBackTitle: "Back" }}>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen
        name="menu"
        options={{
          presentation: "modal",
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="voice-recordings"
        options={{
          title: "My Voice Recordings",
          headerBackTitle: "Back",
        }}
      />
      <Stack.Screen name="+not-found" />
    </Stack>
  );
}

function DailyVerseSync() {
  const { settings, isLoaded } = useSettings();

  useEffect(() => {
    if (!isLoaded) return;
    void refreshDailyVerseNotificationIfEnabled(settings.dailyVerseNotification);
  }, [isLoaded, settings.dailyVerseNotification]);

  return null;
}

function StartupOverlays() {
  const { colors } = useSettings();
  const { showNotifModal, handleNotifAllow, handleNotifSkip } = useStartup();

  return (
    <NotificationOnboardingModal
      visible={showNotifModal}
      accentColor={colors.primary}
      backgroundColor={colors.card}
      textColor={colors.textPrimary}
      textSecondary={colors.textSecondary}
      onAllow={handleNotifAllow}
      onSkip={handleNotifSkip}
    />
  );
}

export default function RootLayout() {
  const onLayoutRootView = useCallback(() => {
    void SplashScreen.hideAsync();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <GestureHandlerRootView style={{ flex: 1 }} onLayout={onLayoutRootView}>
        <SettingsProvider>
          <MonetizationProvider>
            <StartupProvider>
              <AppProvider>
                <DailyVerseSync />
                <StartupOverlays />
                <RootLayoutNav />
              </AppProvider>
            </StartupProvider>
          </MonetizationProvider>
        </SettingsProvider>
      </GestureHandlerRootView>
    </QueryClientProvider>
  );
}
