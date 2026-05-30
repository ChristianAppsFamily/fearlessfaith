import React, { useMemo } from "react";
import { Platform, View } from "react-native";
import { BannerAd, BannerAdSize } from "react-native-google-mobile-ads";
import { getBannerAdUnitId } from "@/constants/ads";

interface BottomBannerAdProps {
  adsReady: boolean;
  hidden?: boolean;
}

export default function BottomBannerAd({ adsReady, hidden }: BottomBannerAdProps) {
  const unitId = useMemo(() => getBannerAdUnitId(), []);

  if (hidden || !adsReady || Platform.OS === "web") {
    return null;
  }

  return (
    <View
      testID="bottom-banner-ad"
      style={{
        width: "100%",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "transparent",
      }}
    >
      <BannerAd unitId={unitId} size={BannerAdSize.ANCHORED_ADAPTIVE_BANNER} />
    </View>
  );
}
