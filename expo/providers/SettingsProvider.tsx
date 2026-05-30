import AsyncStorage from "@react-native-async-storage/async-storage";
import createContextHook from "@nkzw/create-context-hook";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useColorScheme } from "react-native";
import { getAppColors, type ColorPalette } from "@/constants/colors";

export type ThemeMode = "system" | "light" | "dark";
export type CustomThemeId = "default" | "ocean" | "sunset" | "forest" | "royal";

interface Settings {
  themeMode: ThemeMode;
  customThemeId: CustomThemeId;
  dailyVerseNotification: boolean;
}

const SETTINGS_KEY = "@fearlessfaith/settings";

const defaultSettings: Settings = {
  themeMode: "system",
  customThemeId: "default",
  dailyVerseNotification: false,
};

export const [SettingsProvider, useSettings] = createContextHook(() => {
  const systemColorScheme = useColorScheme();
  const [settings, setSettings] = useState<Settings>(defaultSettings);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    void (async () => {
      try {
        const stored = await AsyncStorage.getItem(SETTINGS_KEY);
        if (stored) {
          setSettings({ ...defaultSettings, ...JSON.parse(stored) });
        }
      } finally {
        setIsLoaded(true);
      }
    })();
  }, []);

  const updateSettings = useCallback((updates: Partial<Settings>) => {
    setSettings((prev) => {
      const next = { ...prev, ...updates };
      void AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const isDarkMode =
    settings.themeMode === "system"
      ? systemColorScheme === "dark"
      : settings.themeMode === "dark";

  const colors: ColorPalette = getAppColors(isDarkMode, settings.customThemeId);

  return useMemo(
    () => ({
      settings,
      updateSettings,
      isLoaded,
      isDarkMode,
      colors,
    }),
    [settings, updateSettings, isLoaded, isDarkMode, colors],
  );
});
