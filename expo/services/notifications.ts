import AsyncStorage from "@react-native-async-storage/async-storage";
import { Platform } from "react-native";

export const NOTIFICATION_ONBOARDING_KEY = "ff_notification_onboarding_seen";
export const NOTIF_PROMPT_KEY = "ff_notificationsPrompted_v1";
export const DAILY_VERSE_NOTIFICATION_ID = "ff-daily-verse";
export const DAILY_VERSE_TIMEZONE = "America/Los_Angeles";
export const DAILY_VERSE_HOUR_PST = 7;
export const DAILY_VERSE_MINUTE_PST = 0;

type ExpoNotifications = typeof import("expo-notifications");

let notificationsModule: ExpoNotifications | null | undefined;
let handlerConfigured = false;

const DAILY_VERSES = [
  { text: "Be strong and courageous. Do not be afraid.", reference: "Joshua 1:9" },
  { text: "The Lord is my light and my salvation—whom shall I fear?", reference: "Psalm 27:1" },
  { text: "God gave us a spirit not of fear but of power and love.", reference: "2 Timothy 1:7" },
  { text: "When I am afraid, I put my trust in you.", reference: "Psalm 56:3" },
  { text: "Do not fear, for I am with you.", reference: "Isaiah 41:10" },
  { text: "The Lord is my shepherd; I shall not want.", reference: "Psalm 23:1" },
  { text: "I can do all things through Christ who strengthens me.", reference: "Philippians 4:13" },
];

function getDailyVerse() {
  const dayIndex = new Date().getDate() % DAILY_VERSES.length;
  return DAILY_VERSES[dayIndex];
}

async function loadNotifications(): Promise<ExpoNotifications | null> {
  if (Platform.OS === "web") return null;
  if (notificationsModule !== undefined) return notificationsModule;

  try {
    const Notifications = await import("expo-notifications");
    if (!handlerConfigured) {
      Notifications.setNotificationHandler({
        handleNotification: async () => ({
          shouldShowAlert: true,
          shouldPlaySound: true,
          shouldSetBadge: false,
          shouldShowBanner: true,
          shouldShowList: true,
        }),
      });
      handlerConfigured = true;
    }
    notificationsModule = Notifications;
    return Notifications;
  } catch (err) {
    console.log("[FF] expo-notifications unavailable:", err);
    notificationsModule = null;
    return null;
  }
}

export function setupNotificationHandler() {
  void loadNotifications();
}

export async function hasSeenNotificationOnboarding(): Promise<boolean> {
  const seen = await AsyncStorage.getItem(NOTIFICATION_ONBOARDING_KEY);
  return seen === "true";
}

export async function markNotificationOnboardingSeen(): Promise<void> {
  await AsyncStorage.setItem(NOTIFICATION_ONBOARDING_KEY, "true");
}

export async function requestNotificationPermissionIfNeeded(): Promise<boolean> {
  if (Platform.OS === "web") return false;

  const Notifications = await loadNotifications();
  if (!Notifications) return false;

  const alreadyPrompted = await AsyncStorage.getItem(NOTIF_PROMPT_KEY);
  if (alreadyPrompted === "true") {
    const existing = await Notifications.getPermissionsAsync();
    return existing.status === Notifications.PermissionStatus.GRANTED;
  }

  const existing = await Notifications.getPermissionsAsync();
  let status = existing.status;

  if (status !== Notifications.PermissionStatus.GRANTED) {
    const requested = await Notifications.requestPermissionsAsync({
      ios: {
        allowAlert: true,
        allowBadge: false,
        allowSound: true,
      },
    });
    status = requested.status;
  }

  await AsyncStorage.setItem(NOTIF_PROMPT_KEY, "true");

  if (Platform.OS === "android" && status === Notifications.PermissionStatus.GRANTED) {
    await Notifications.setNotificationChannelAsync("daily-verse", {
      name: "Daily Bible Verse",
      importance: Notifications.AndroidImportance.DEFAULT,
      sound: "default",
    });
  }

  return status === Notifications.PermissionStatus.GRANTED;
}

export async function cancelDailyVerseNotification(): Promise<void> {
  const Notifications = await loadNotifications();
  if (!Notifications) return;
  await Notifications.cancelScheduledNotificationAsync(DAILY_VERSE_NOTIFICATION_ID);
}

export async function scheduleDailyVerseNotification(): Promise<boolean> {
  const Notifications = await loadNotifications();
  if (!Notifications) return false;

  const granted = await requestNotificationPermissionIfNeeded();
  if (!granted) return false;

  const verse = getDailyVerse();
  await cancelDailyVerseNotification();

  await Notifications.scheduleNotificationAsync({
    identifier: DAILY_VERSE_NOTIFICATION_ID,
    content: {
      title: "Fearless Faith — Daily Verse",
      body: `"${verse.text}" — ${verse.reference}`,
      sound: true,
      data: { type: "daily-verse" },
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.CALENDAR,
      hour: DAILY_VERSE_HOUR_PST,
      minute: DAILY_VERSE_MINUTE_PST,
      repeats: true,
      timezone: DAILY_VERSE_TIMEZONE,
    },
  });

  return true;
}

export async function refreshDailyVerseNotificationIfEnabled(enabled: boolean): Promise<void> {
  if (!enabled || Platform.OS === "web") return;
  const Notifications = await loadNotifications();
  if (!Notifications) return;
  const settings = await Notifications.getPermissionsAsync();
  if (settings.status !== Notifications.PermissionStatus.GRANTED) return;
  await scheduleDailyVerseNotification();
}

export async function syncDailyVerseNotification(enabled: boolean): Promise<boolean> {
  if (Platform.OS === "web") return false;
  if (!enabled) {
    await cancelDailyVerseNotification();
    return true;
  }
  return scheduleDailyVerseNotification();
}
