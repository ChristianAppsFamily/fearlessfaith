import React, { useCallback } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Switch,
  ScrollView,
  Linking,
  Platform,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import {
  X,
  Bell,
  Star,
  ShieldOff,
  Mail,
  Users,
  ChevronRight,
  BookOpen,
} from 'lucide-react-native';
import Colors from '@/constants/colors';
import { useApp } from '@/providers/AppProvider';

interface MenuItemProps {
  icon: React.ReactNode;
  label: string;
  subtitle?: string;
  onPress: () => void;
  rightElement?: React.ReactNode;
}

function MenuItem({ icon, label, subtitle, onPress, rightElement }: MenuItemProps) {
  return (
    <TouchableOpacity style={styles.menuItem} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.menuItemIcon}>{icon}</View>
      <View style={styles.menuItemContent}>
        <Text style={styles.menuItemLabel}>{label}</Text>
        {subtitle && <Text style={styles.menuItemSubtitle}>{subtitle}</Text>}
      </View>
      {rightElement ?? <ChevronRight color={Colors.textMuted} size={18} />}
    </TouchableOpacity>
  );
}

export default function MenuScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { dailyReminderEnabled, toggleDailyReminder } = useApp();

  const handleClose = useCallback(() => {
    if (Platform.OS !== 'web') {
      void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    router.back();
  }, [router]);

  const handleRateApp = useCallback(() => {
    console.log('Rate app pressed');
  }, []);

  const handleRemoveAds = useCallback(() => {
    console.log('Remove ads pressed');
  }, []);

  const handleContactSupport = useCallback(() => {
    void Linking.openURL('mailto:support@christianappempire.com');
  }, []);

  const handleJoinCommunity = useCallback(() => {
    console.log('Join community pressed');
  }, []);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={styles.logoIcon}>
            <BookOpen color={Colors.primary} size={20} />
          </View>
          <Text style={styles.headerTitle}>Menu</Text>
        </View>
        <TouchableOpacity
          style={styles.closeButton}
          onPress={handleClose}
          testID="menu-close"
        >
          <X color={Colors.textPrimary} size={22} />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>SETTINGS</Text>
          <View style={styles.sectionCard}>
            <MenuItem
              icon={<Bell color={Colors.primary} size={20} />}
              label="Daily Reminder"
              subtitle="Get a verse notification each morning"
              onPress={toggleDailyReminder}
              rightElement={
                <Switch
                  value={dailyReminderEnabled}
                  onValueChange={toggleDailyReminder}
                  trackColor={{
                    false: Colors.border,
                    true: 'rgba(193, 18, 31, 0.4)',
                  }}
                  thumbColor={
                    dailyReminderEnabled ? Colors.primary : '#f4f3f4'
                  }
                />
              }
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>SUPPORT</Text>
          <View style={styles.sectionCard}>
            <MenuItem
              icon={<Star color={Colors.streak} size={20} />}
              label="Rate This App"
              subtitle="Help us spread the word"
              onPress={handleRateApp}
            />
            <View style={styles.divider} />
            <MenuItem
              icon={<ShieldOff color={Colors.primary} size={20} />}
              label="Remove Ads"
              subtitle="One-time purchase — $4.99"
              onPress={handleRemoveAds}
            />
            <View style={styles.divider} />
            <MenuItem
              icon={<Mail color="#6366F1" size={20} />}
              label="Contact Support"
              subtitle="We'd love to hear from you"
              onPress={handleContactSupport}
            />
            <View style={styles.divider} />
            <MenuItem
              icon={<Users color={Colors.success} size={20} />}
              label="Join The Community"
              subtitle="Connect with fellow believers"
              onPress={handleJoinCommunity}
            />
          </View>
        </View>

        <View style={styles.footer}>
          <View style={styles.footerLogo}>
            <BookOpen color={Colors.primary} size={18} />
            <Text style={styles.footerAppName}>Fearless Faith</Text>
          </View>
          <Text style={styles.footerDev}>
            Developed by Christian App Empire LLC
          </Text>
          <Text style={styles.footerCopyright}>
            Copyright 2026. All Rights Reserved.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  logoIcon: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: 'rgba(193, 18, 31, 0.08)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700' as const,
    color: Colors.textPrimary,
  },
  closeButton: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.shadow,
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
    fontWeight: '700' as const,
    color: Colors.textMuted,
    letterSpacing: 1.2,
    marginBottom: 10,
    paddingLeft: 4,
  },
  sectionCard: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 10,
    elevation: 2,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  menuItemIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: Colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  menuItemContent: {
    flex: 1,
  },
  menuItemLabel: {
    fontSize: 15,
    fontWeight: '600' as const,
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  menuItemSubtitle: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.border,
    marginLeft: 70,
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 32,
    paddingBottom: 60,
  },
  footerLogo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  footerAppName: {
    fontSize: 16,
    fontWeight: '700' as const,
    color: Colors.textPrimary,
  },
  footerDev: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginBottom: 4,
  },
  footerCopyright: {
    fontSize: 11,
    color: Colors.textMuted,
  },
});
