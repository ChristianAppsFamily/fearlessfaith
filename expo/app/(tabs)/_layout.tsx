import { Tabs } from "expo-router";
import { BookOpen, Heart, MessageSquareText, NotebookPen } from "lucide-react-native";
import React from "react";
import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import BottomBannerAd from "@/components/BottomBannerAd";
import { useMonetization } from "@/providers/MonetizationContext";
import { useSettings } from "@/providers/SettingsProvider";
import { useStartup } from "@/providers/StartupProvider";

export default function TabLayout() {
  const insets = useSafeAreaInsets();
  const { colors } = useSettings();
  const { adsReady } = useStartup();
  const { isPro } = useMonetization();

  return (
    <>
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: colors.tabIconDefault,
          headerShown: false,
          tabBarStyle: {
            backgroundColor: colors.card,
            borderTopColor: colors.border,
            borderTopWidth: 0.5,
            marginBottom: isPro ? 0 : 0,
          },
          tabBarLabelStyle: {
            fontSize: 11,
            fontWeight: "600" as const,
          },
        }}
      >
        <Tabs.Screen
          name="(home)"
          options={{
            title: "Verses",
            tabBarIcon: ({ color, size }) => <BookOpen color={color} size={size} />,
          }}
        />
        <Tabs.Screen
          name="commentary"
          options={{
            title: "Commentary",
            tabBarIcon: ({ color, size }) => (
              <MessageSquareText color={color} size={size} />
            ),
          }}
        />
        <Tabs.Screen
          name="journal"
          options={{
            title: "Journal",
            tabBarIcon: ({ color, size }) => (
              <NotebookPen color={color} size={size} />
            ),
          }}
        />
        <Tabs.Screen
          name="favorites"
          options={{
            title: "Favorites",
            tabBarIcon: ({ color, size }) => <Heart color={color} size={size} />,
          }}
        />
      </Tabs>
      <View
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: insets.bottom + 49,
          alignItems: "center",
        }}
        pointerEvents="box-none"
      >
        <BottomBannerAd adsReady={adsReady} hidden={isPro} />
      </View>
    </>
  );
}
