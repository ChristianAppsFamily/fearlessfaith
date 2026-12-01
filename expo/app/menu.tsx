import React, { useCallback } from "react";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Switch,
  ScrollView,
  Linking,
  Platform,
  Alert,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import * as Haptics from "expo-haptics";
import * as StoreReview from "expo-store-review";
import {
  X,
  Bell,
  Star,
  ShieldOff,
  Mail,
  Users,
  ChevronRight,
  BookOpen,
  Settings,
  Facebook,
  Instagram,
  Grid,
  Shield,
  Palette,
  Sun,
  Mic,
  Moon,
  Monitor,
} from "lucide-react-native";
import { customThemes } from "@/constants/colors";
import {
  APP_STORE_DEVELOPER_URL,
  COMMUNITY_URL,
  CONTACT_EMAIL,
  FACEBOOK_URL,
  INSTAGRAM_URL,
  PRIVACY_POLICY_URL,
} from "@/constants/links";
import { useMonetization } from "@/providers/MonetizationContext";
import {
  useSettings,
  type CustomThemeId,
  type ThemeMode,
} from "@/providers/SettingsProvider";
import {
  requestNotificationPermissionIfNeeded,
  syncDailyVerseNotification,
} from "@/services/notifications";

interface MenuItemProps {
  icon: React.ReactNode;
  label: string;
  subtitle?: string;
  onPress: () => void;
  rightElement?: React.ReactNode;
  colors: ReturnType<typeof useSettings>["colors"];
}

function MenuItem({ icon, label, subtitle, onPress, rightElement, colors }: MenuItemProps) {
  return (
    <TouchableOpacity style={styles.menuItem} onPress={onPress} activeOpacity={0.7}>
      <View style={[styles.menuItemIcon, { backgroundColor: colors.background }]}>{icon}</View>
      <View style={styles.menuItemContent}>
        <Text style={[styles.menuItemLabel, { color: colors.textPrimary }]}>{label}</Text>
        {subtitle ? (
          <Text style={[styles.menuItemSubtitle, { color: colors.textSecondary }]}>
            {subtitle}
          </Text>
        ) : null}
      </View>
      {rightElement ?? <ChevronRight color={colors.textMuted} size={18} />}
    </TouchableOpacity>
  );
}

export default function MenuScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { colors, settings, updateSettings } = useSettings();
  const { isPro, purchaseProUpgrade, restorePurchases, purchaseBusy } = useMonetization();

  const handleClose = useCallback(() => {
    if (Platform.OS !== "web") {
      void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    router.back();
  }, [router]);

  const openUrl = useCallback((url: string) => {
    void Linking.openURL(url).catch(() => {
      Alert.alert("Link Error", "Could not open this link.");
    });
  }, []);

  const handleRateApp = useCallback(async () => {
    if (Platform.OS === "web") return;
    try {
      if (StoreReview.hasAction && (await StoreReview.hasAction())) {
        await StoreReview.requestReview();
        return;
      }
      if (StoreReview.isAvailableAsync && (await StoreReview.isAvailableAsync())) {
        await StoreReview.requestReview();
      }
    } catch {
      Alert.alert("Rate App", "Please rate Fearless Faith on the App Store.");
    }
  }, []);

  const handleRemoveAds = useCallback(async () => {
    if (isPro) {
      Alert.alert("Pro Active", "You already own the Pro version. Ads are removed.");
      return;
    }
    Alert.alert(
      "Buy Pro Version!",
      "Remove ads and unlock custom themes for a one-time purchase of $4.99.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: purchaseBusy ? "Please wait…" : "Buy $4.99",
          onPress: () => void purchaseProUpgrade(),
        },
        { text: "Restore Purchase", onPress: () => void restorePurchases() },
      ],
    );
  }, [isPro, purchaseBusy, purchaseProUpgrade, restorePurchases]);

  const handleContact = useCallback(() => {
    void Linking.openURL(
      `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Fearless Faith App")}`,
    );
  }, []);

  const handleDailyVerseToggle = useCallback(
    async (enabled: boolean) => {
      updateSettings({ dailyVerseNotification: enabled });
      if (enabled) {
        const granted = await requestNotificationPermissionIfNeeded();
        if (!granted) {
          Alert.alert(
            "Notifications Disabled",
            "Please enable notifications in your device Settings to receive daily Bible verses at 7:00 AM Pacific.",
          );
          updateSettings({ dailyVerseNotification: false });
          return;
        }
        await syncDailyVerseNotification(true);
      } else {
        await syncDailyVerseNotification(false);
      }
    },
    [updateSettings],
  );

  const handleThemeMode = useCallback(
    (mode: ThemeMode) => {
      updateSettings({ themeMode: mode });
    },
    [updateSettings],
  );

  const handleCustomTheme = useCallback(
    (themeId: CustomThemeId) => {
      if (themeId !== "default" && !isPro) {
        Alert.alert(
          "Custom Themes (Pro)",
          "Custom themes are included with the Pro version ($4.99).",
          [
            { text: "Cancel", style: "cancel" },
            { text: "Buy Pro", onPress: () => void purchaseProUpgrade() },
          ],
        );
        return;
      }
      updateSettings({ customThemeId: themeId });
    },
    [isPro, purchaseProUpgrade, updateSettings],
  );

  const themeModes: { mode: ThemeMode; label: string; icon: React.ReactNode }[] = [
    {
      mode: "system",
      label: "System",
      icon: (
        <Monitor
          color={settings.themeMode === "system" ? "#FFF" : colors.textSecondary}
          size={18}
        />
      ),
    },
    {
      mode: "light",
      label: "Light",
      icon: (
        <Sun color={settings.themeMode === "light" ? "#FFF" : colors.textSecondary} size={18} />
      ),
    },
    {
      mode: "dark",
      label: "Dark",
      icon: (
        <Moon color={settings.themeMode === "dark" ? "#FFF" : colors.textSecondary} size={18} />
      ),
    },
  ];

  return (
    <View style={[styles.container, { paddingTop: insets.top, backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={[styles.logoIcon, { backgroundColor: colors.primaryLight }]}>
            <Settings color={colors.primary} size={20} />
          </View>
          <Text style={[styles.headerTitle, { color: colors.textPrimary }]}>Settings</Text>
        </View>
        <TouchableOpacity
          style={[styles.closeButton, { backgroundColor: colors.card }]}
          onPress={handleClose}
          testID="menu-close"
        >
          <X color={colors.textPrimary} size={22} />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.section}>
          <Text style={[styles.sectionLabel, { color: colors.textMuted }]}>SETTINGS</Text>
          <View style={[styles.sectionCard, { backgroundColor: colors.card }]}>
            <MenuItem
              icon={<Bell color={colors.primary} size={20} />}
              label="Daily Verse Notification"
              subtitle="7:00 AM Pacific, daily Bible verse"
              onPress={() => void handleDailyVerseToggle(!settings.dailyVerseNotification)}
              colors={colors}
              rightElement={
                <Switch
                  value={settings.dailyVerseNotification}
                  onValueChange={(v) => void handleDailyVerseToggle(v)}
                  trackColor={{
                    false: colors.border,
                    true: "rgba(193, 18, 31, 0.4)",
                  }}
                  thumbColor={settings.dailyVerseNotification ? colors.primary : "#f4f3f4"}
                />
              }
            />
            <View style={[styles.divider, { backgroundColor: colors.border }]} />
            <MenuItem
              icon={<Shield color="#6366F1" size={20} />}
              label="Privacy Policy"
              subtitle="How we handle your data"
              onPress={() => openUrl(PRIVACY_POLICY_URL)}
              colors={colors}
            />
            <View style={[styles.divider, { backgroundColor: colors.border }]} />
            <MenuItem
              icon={<ShieldOff color={colors.primary} size={20} />}
              label={isPro ? "Pro Version Active" : "Remove Ads, Go Pro"}
              subtitle={isPro ? "Thank you for your support!" : "One-time purchase, $4.99"}
              onPress={handleRemoveAds}
              colors={colors}
            />
            <View style={[styles.divider, { backgroundColor: colors.border }]} />
            <MenuItem
              icon={<Mic color="#6366F1" size={20} />}
              label="My Voice Recordings"
              subtitle="Play or delete saved recordings"
              onPress={() => router.push('/voice-recordings')}
              colors={colors}
            />
            <View style={[styles.divider, { backgroundColor: colors.border }]} />
            <MenuItem
              icon={<Star color={colors.streak} size={20} />}
              label="Rate This App"
              subtitle="Help us spread the word"
              onPress={() => void handleRateApp()}
              colors={colors}
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionLabel, { color: colors.textMuted }]}>
            APPEARANCE {isPro ? "" : "(Pro themes locked)"}
          </Text>
          <View style={[styles.sectionCard, { backgroundColor: colors.card }]}>
            <View style={styles.themeRow}>
              {themeModes.map((t) => (
                <TouchableOpacity
                  key={t.mode}
                  style={[
                    styles.themeChip,
                    {
                      backgroundColor:
                        settings.themeMode === t.mode ? colors.primary : colors.background,
                    },
                  ]}
                  onPress={() => handleThemeMode(t.mode)}
                >
                  {t.icon}
                  <Text
                    style={{
                      color: settings.themeMode === t.mode ? "#FFF" : colors.textSecondary,
                      fontSize: 12,
                      fontWeight: "600",
                      marginTop: 4,
                    }}
                  >
                    {t.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
            <View style={[styles.divider, { backgroundColor: colors.border, marginLeft: 16 }]} />
            <View style={styles.customThemesHeader}>
              <Palette color={colors.primary} size={20} />
              <Text style={[styles.customThemesTitle, { color: colors.textPrimary }]}>
                Custom Themes
              </Text>
            </View>
            <View style={styles.themeGrid}>
              {(Object.keys(customThemes) as CustomThemeId[]).map((themeId) => {
                const locked = themeId !== "default" && !isPro;
                const selected = settings.customThemeId === themeId;
                return (
                  <TouchableOpacity
                    key={themeId}
                    style={[
                      styles.themeOption,
                      {
                        borderColor: selected ? colors.primary : colors.border,
                        backgroundColor: colors.background,
                        opacity: locked ? 0.6 : 1,
                      },
                    ]}
                    onPress={() => handleCustomTheme(themeId)}
                  >
                    <Text style={{ color: colors.textPrimary, fontWeight: "600", fontSize: 13 }}>
                      {customThemes[themeId].label}
                      {locked ? " 🔒" : ""}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionLabel, { color: colors.textMuted }]}>CONNECT</Text>
          <View style={[styles.sectionCard, { backgroundColor: colors.card }]}>
            <MenuItem
              icon={<Facebook color="#1877F2" size={20} />}
              label="Facebook"
              onPress={() => openUrl(FACEBOOK_URL)}
              colors={colors}
            />
            <View style={[styles.divider, { backgroundColor: colors.border }]} />
            <MenuItem
              icon={<Instagram color="#E4405F" size={20} />}
              label="Follow Us On Instagram"
              onPress={() => openUrl(INSTAGRAM_URL)}
              colors={colors}
            />
            <View style={[styles.divider, { backgroundColor: colors.border }]} />
            <MenuItem
              icon={<Users color={colors.success} size={20} />}
              label="Join Our Community"
              subtitle="proverbs31Way.com (women only)"
              onPress={() => openUrl(COMMUNITY_URL)}
              colors={colors}
            />
            <View style={[styles.divider, { backgroundColor: colors.border }]} />
            <MenuItem
              icon={<Mail color="#6366F1" size={20} />}
              label="Contact Us"
              subtitle={CONTACT_EMAIL}
              onPress={handleContact}
              colors={colors}
            />
            <View style={[styles.divider, { backgroundColor: colors.border }]} />
            <MenuItem
              icon={<Grid color={colors.primary} size={20} />}
              label="More Apps"
              subtitle="Christian App Empire on the App Store"
              onPress={() => openUrl(APP_STORE_DEVELOPER_URL)}
              colors={colors}
            />
          </View>
        </View>

        <View style={styles.footer}>
          <View style={styles.footerLogo}>
            <BookOpen color={colors.primary} size={18} />
            <Text style={[styles.footerAppName, { color: colors.textPrimary }]}>Fearless Faith</Text>
          </View>
          <Text style={[styles.footerDev, { color: colors.textSecondary }]}>Developed By</Text>
          <Text style={[styles.footerDev, { color: colors.textSecondary }]}>
            Christian App Empire LLC
          </Text>
          <Text style={[styles.footerCopyright, { color: colors.textMuted }]}>
            Copyright © 2026 Christian App Empire LLC
          </Text>
          <Text style={[styles.footerCopyright, { color: colors.textMuted }]}>
            All Rights Reserved.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  logoIcon: {
    width: 38,
    height: 38,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "700" as const,
  },
  closeButton: {
    width: 38,
    height: 38,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
  },
  section: {
    marginBottom: 24,
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: "700" as const,
    letterSpacing: 1.2,
    marginBottom: 10,
    paddingLeft: 4,
  },
  sectionCard: {
    borderRadius: 16,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 10,
    elevation: 2,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
  },
  menuItemIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
  },
  menuItemContent: {
    flex: 1,
  },
  menuItemLabel: {
    fontSize: 15,
    fontWeight: "600" as const,
    marginBottom: 2,
  },
  menuItemSubtitle: {
    fontSize: 12,
  },
  divider: {
    height: 1,
    marginLeft: 70,
  },
  themeRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    padding: 16,
  },
  themeChip: {
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 12,
  },
  customThemesHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  customThemesTitle: {
    fontSize: 15,
    fontWeight: "600",
  },
  themeGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    padding: 16,
    paddingTop: 8,
  },
  themeOption: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 10,
    borderWidth: 1.5,
  },
  footer: {
    alignItems: "center",
    paddingVertical: 32,
    paddingBottom: 60,
  },
  footerLogo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 8,
  },
  footerAppName: {
    fontSize: 16,
    fontWeight: "700" as const,
  },
  footerDev: {
    fontSize: 12,
    marginBottom: 2,
  },
  footerCopyright: {
    fontSize: 11,
    textAlign: "center",
  },
});
