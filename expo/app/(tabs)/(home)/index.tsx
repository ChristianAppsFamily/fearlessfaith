import React, { useRef, useCallback, useEffect, useMemo } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  Share,
  Animated,
  Platform,
} from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { Heart, Share2, Menu, Cross, Flame } from 'lucide-react-native';
import ListenRecordButtons from '@/components/ListenRecordButtons';
import Colors from '@/constants/colors';
import { useVerseSpeech } from '@/hooks/useVerseSpeech';
import { useApp } from '@/providers/AppProvider';

export default function VersesScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { selectedVerse, streak, toggleFavorite, isFavorite } = useApp();
  const speech = useVerseSpeech();

  const speakText = useMemo(
    () =>
      `${selectedVerse.reference}. ${selectedVerse.text}. Verse Commentary. ${selectedVerse.commentary.explanation}`,
    [selectedVerse],
  );

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const heartScale = useRef(new Animated.Value(1)).current;

  const favored = isFavorite(selectedVerse.id);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, slideAnim, selectedVerse.id]);

  const handleShare = useCallback(async () => {
    if (Platform.OS !== 'web') {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    try {
      await Share.share({
        message: `"${selectedVerse.text}"\n\n${selectedVerse.reference}\n\nShared via Fearless Faith`,
      });
    } catch (error) {
      console.log('Share error:', error);
    }
  }, [selectedVerse]);

  const handleFavorite = useCallback(() => {
    if (Platform.OS !== 'web') {
      void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }
    Animated.sequence([
      Animated.timing(heartScale, {
        toValue: 1.4,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.timing(heartScale, {
        toValue: 1,
        duration: 150,
        useNativeDriver: true,
      }),
    ]).start();
    toggleFavorite(selectedVerse.id);
  }, [selectedVerse.id, toggleFavorite, heartScale]);

  const handleMenuPress = useCallback(() => {
    if (Platform.OS !== 'web') {
      void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    router.push('/menu');
  }, [router]);

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingTop: insets.top },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <View style={styles.logoContainer}>
              <Cross color={Colors.primary} size={22} />
            </View>
            <View>
              <Text style={styles.headerTitle}>Fearless Faith</Text>
              <Text style={styles.headerSubtitle}>Daily Verses</Text>
            </View>
          </View>
          <TouchableOpacity
            style={styles.menuButton}
            onPress={handleMenuPress}
            testID="menu-button"
          >
            <Menu color={Colors.textPrimary} size={24} />
          </TouchableOpacity>
        </View>

        <View style={styles.streakContainer}>
          <View style={styles.streakBadge}>
            <Flame color={Colors.streak} size={16} />
            <Text style={styles.streakText}>
              {streak} day{streak !== 1 ? 's' : ''} streak
            </Text>
          </View>
        </View>

        <Animated.View
          style={[
            styles.heroWrapper,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <View style={styles.heroCard}>
            <Image
              source={{ uri: selectedVerse.imageUrl }}
              style={styles.heroImage}
              contentFit="cover"
            />
            <LinearGradient
              colors={['transparent', 'rgba(0,0,0,0.45)', 'rgba(0,0,0,0.88)']}
              style={styles.heroGradient}
            />
            <View style={styles.heroContent}>
              <View style={styles.dailyLabel}>
                <Text style={styles.dailyLabelText}>DAILY VERSE</Text>
              </View>
              <Text style={styles.heroReference}>{selectedVerse.reference}</Text>
              <Text style={styles.heroText}>{selectedVerse.text}</Text>
            </View>
          </View>
        </Animated.View>

        <View style={styles.actionRow}>
          <TouchableOpacity
            style={styles.shareButton}
            onPress={handleShare}
            activeOpacity={0.8}
            testID="share-button"
          >
            <Share2 color={Colors.white} size={18} />
            <Text style={styles.shareButtonText}>Share Verse</Text>
          </TouchableOpacity>

          <Animated.View style={{ transform: [{ scale: heartScale }] }}>
            <TouchableOpacity
              style={[
                styles.favoriteButton,
                favored && styles.favoriteButtonActive,
              ]}
              onPress={handleFavorite}
              activeOpacity={0.7}
              testID="favorite-button"
            >
              <Heart
                color={favored ? Colors.white : Colors.primary}
                size={20}
                fill={favored ? Colors.white : 'none'}
              />
            </TouchableOpacity>
          </Animated.View>
        </View>

        <View style={styles.commentarySection}>
          <Text style={styles.commentaryTitle}>Verse Commentary</Text>
          <Text style={styles.commentaryBody}>
            {selectedVerse.commentary.explanation}
          </Text>
          <ListenRecordButtons
            speakText={speakText}
            speech={speech}
            recordingDefaultTitle={selectedVerse.reference}
          />
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 16,
    paddingBottom: 8,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  logoContainer: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: Colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '700' as const,
    color: Colors.textPrimary,
    letterSpacing: -0.3,
  },
  headerSubtitle: {
    fontSize: 12,
    color: Colors.textSecondary,
    fontWeight: '500' as const,
    marginTop: 1,
  },
  menuButton: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  streakContainer: {
    paddingVertical: 12,
  },
  streakBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 6,
    backgroundColor: Colors.streakBg,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
  },
  streakText: {
    fontSize: 13,
    fontWeight: '600' as const,
    color: Colors.streak,
  },
  heroWrapper: {
    marginBottom: 16,
  },
  heroCard: {
    borderRadius: 20,
    overflow: 'hidden',
    height: 340,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 8,
  },
  heroImage: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 20,
  },
  heroGradient: {
    ...StyleSheet.absoluteFillObject,
  },
  heroContent: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 24,
  },
  dailyLabel: {
    alignSelf: 'flex-start',
    backgroundColor: Colors.primaryMedium,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 6,
    marginBottom: 14,
  },
  dailyLabelText: {
    color: Colors.white,
    fontSize: 10,
    fontWeight: '700' as const,
    letterSpacing: 1.5,
  },
  heroReference: {
    color: Colors.white,
    fontSize: 20,
    fontWeight: '700' as const,
    marginBottom: 8,
    letterSpacing: -0.2,
  },
  heroText: {
    color: 'rgba(255,255,255,0.92)',
    fontSize: 15,
    lineHeight: 23,
    fontStyle: 'italic',
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 28,
  },
  shareButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: Colors.primary,
    paddingVertical: 14,
    borderRadius: 14,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 4,
  },
  shareButtonText: {
    color: Colors.white,
    fontSize: 15,
    fontWeight: '600' as const,
  },
  favoriteButton: {
    width: 50,
    height: 50,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.white,
  },
  favoriteButtonActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  commentarySection: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 10,
    elevation: 2,
  },
  commentaryTitle: {
    fontSize: 18,
    fontWeight: '700' as const,
    color: Colors.textPrimary,
    letterSpacing: -0.2,
    marginBottom: 12,
  },
  commentaryBody: {
    fontSize: 14,
    lineHeight: 22,
    color: Colors.textSecondary,
  },
});
