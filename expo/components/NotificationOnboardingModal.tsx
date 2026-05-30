import React from "react";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";
import { Bell } from "lucide-react-native";

interface NotificationOnboardingModalProps {
  visible: boolean;
  accentColor: string;
  backgroundColor: string;
  textColor: string;
  textSecondary: string;
  onAllow: () => void;
  onSkip: () => void;
}

export default function NotificationOnboardingModal({
  visible,
  accentColor,
  backgroundColor,
  textColor,
  textSecondary,
  onAllow,
  onSkip,
}: NotificationOnboardingModalProps) {
  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={[styles.card, { backgroundColor }]}>
          <View style={[styles.iconWrap, { backgroundColor: accentColor }]}>
            <Bell color="#FFF" size={28} />
          </View>
          <Text style={[styles.title, { color: textColor }]}>Stay Encouraged Daily</Text>
          <Text style={[styles.body, { color: textSecondary }]}>
            Allow notifications to receive a daily Bible verse at 7:00 AM Pacific. You can
            manage this anytime in Settings.
          </Text>
          <Pressable
            style={[styles.primaryBtn, { backgroundColor: accentColor }]}
            onPress={onAllow}
            testID="notification-allow-btn"
          >
            <Text style={styles.primaryBtnText}>Allow Notifications</Text>
          </Pressable>
          <Pressable onPress={onSkip} style={styles.skipBtn} testID="notification-skip-btn">
            <Text style={[styles.skipText, { color: textSecondary }]}>Not Now</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  card: {
    width: "100%",
    maxWidth: 340,
    borderRadius: 24,
    padding: 24,
    alignItems: "center",
  },
  iconWrap: {
    width: 56,
    height: 56,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 8,
  },
  body: {
    fontSize: 15,
    lineHeight: 22,
    textAlign: "center",
    marginBottom: 20,
  },
  primaryBtn: {
    width: "100%",
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: "center",
  },
  primaryBtnText: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "700",
  },
  skipBtn: {
    marginTop: 12,
    paddingVertical: 8,
  },
  skipText: {
    fontSize: 15,
    fontWeight: "600",
  },
});
