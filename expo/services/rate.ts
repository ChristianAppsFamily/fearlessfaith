import AsyncStorage from "@react-native-async-storage/async-storage";
import * as StoreReview from "expo-store-review";
import { Platform } from "react-native";

const VISIT_COUNT_KEY = "ff_appVisitCount_v1";

export async function maybeRequestRatePrompt(): Promise<void> {
  if (Platform.OS === "web") return;

  const raw = await AsyncStorage.getItem(VISIT_COUNT_KEY);
  const visitCount = (raw ? Number(raw) : 0) + 1;
  await AsyncStorage.setItem(VISIT_COUNT_KEY, String(visitCount));

  const shouldPrompt = visitCount >= 3 && visitCount % 3 === 0;
  if (!shouldPrompt) return;

  try {
    if (StoreReview.hasAction) {
      const canPrompt = await StoreReview.hasAction();
      if (!canPrompt) return;
    } else if (StoreReview.isAvailableAsync) {
      const isAvail = await StoreReview.isAvailableAsync();
      if (!isAvail) return;
    }

    await StoreReview.requestReview();
  } catch {
    // OS may suppress the prompt; we'll try again on the next eligible visit.
  }
}
