import { Platform } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as TrackingTransparency from "expo-tracking-transparency";

const ATT_PROMPT_KEY = "ff_attPrompted_v1";

export async function requestAttIfNeeded(): Promise<void> {
  if (Platform.OS !== "ios") return;

  const alreadyPrompted = await AsyncStorage.getItem(ATT_PROMPT_KEY);
  if (alreadyPrompted === "true") return;

  try {
    const { status } = await TrackingTransparency.getTrackingPermissionsAsync();
    if (status === "granted" || status === "denied") {
      await AsyncStorage.setItem(ATT_PROMPT_KEY, "true");
      return;
    }
  } catch {
    // Continue to request below.
  }

  await TrackingTransparency.requestTrackingPermissionsAsync();
  await AsyncStorage.setItem(ATT_PROMPT_KEY, "true");
}
