import React, { useRef, useCallback, useEffect } from 'react';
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
import {
  Heart,
  Share2,
  Menu,
  BookOpen,
  Flame,
  ChevronRight,
} from 'lucide-react-native';
import Colors from '@/constants/colors';
import { useApp } from '@/providers/AppProvider';
import { getRecentVerses } from '@/mocks/verses';
import { VerseWithCommentary } from '@/types/verse';

export default function VersesScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const {
    selectedVerse,
    streak,
    toggleFavorite,
    isFavorite,
    setSelectedVerse,
  } = useApp();

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const heartScale = useRef(new Animated.Value(1)).current;

  const recentVerses = getRecentVerses(selectedVerse.id);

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
  }, [fadeAnim, slideAnim]);

  const handleShare = useCallback(async () => {
    if (Platform.OS !== 'web') {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    try {
      await Share.share({
        message: `"${selectedVerse.text}"\n\n— ${selectedVerse.reference}\n\nShared via Fearless Faith`,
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

  const handleVersePress = useCallback(
    (verse: VerseWithCommentary) => {
      if (Platform.OS !== 'web') {
        void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      }
      setSelectedVerse(verse);
      router.push('/(tabs)/commentary');
    },
    [setSelectedVerse, router]
  );

  const handleMenuPress = useCallback(() => {
    if (Platform.OS !== 'web') {
      void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    router.push('/menu');
  }, [router]);

  const favored = isFavorite(selectedVerse.id);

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
              <BookOpen color={Colors.primary} size={22} />
            </View>
            <View>
              <Text style={styles.headerTitle}>Fearless Faith</Text>
              <Text style={styles.headerSubtitle}>Daily Devotional</Text>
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
            styles.heroCard,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <Image
            source={{ uri: selectedVerse.imageUrl }}
            style={styles.heroImage}
            contentFit="cover"
          />
          <LinearGradient
            colors={['transparent', 'rgba(0,0,0,0.45)', 'rgba(0,0,0,0.85)']}
            style={styles.heroGradient}
          />
          <View style={styles.heroContent}>
            <View style={styles.dailyLabel}>
              <Text style={styles.dailyLabelText}>DAILY VERSE</Text>
            </View>
            <Text style={styles.heroReference}>{selectedVerse.reference}</Text>
            <Text style={styles.heroText}>{selectedVerse.text}</Text>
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

        <View style={styles.recentSection}>
          <View style={styles.recentHeader}>
            <Text style={styles.recentTitle}>Recent Verses</Text>
          </View>
          {recentVerses.map((verse, index) => (
            <TouchableOpacity
              key={verse.id}
              style={[
                styles.recentCard,
                index === recentVerses.length - 1 && styles.recentCardLast,
              ]}
              onPress={() => handleVersePress(verse)}
              activeOpacity={0.7}
              testID={`recent-verse-${verse.id}`}
            >
              <View style={styles.recentCardLeft}>
                <Image
                  source={{ uri: verse.imageUrl }}
                  style={styles.recentThumb}
                  contentFit="cover"
                />
              </View>
              <View style={styles.recentCardContent}>
                <Text style={styles.recentReference}>{verse.reference}</Text>
                <Text style={styles.recentPreview} numberOfLines={2}>
                  {verse.text}
                </Text>
              </View>
              <View style={styles.recentCardRight}>
                <TouchableOpacity
                  onPress={() => {
                    if (Platform.OS !== 'web') {
                      void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                    }
                    toggleFavorite(verse.id);
                  }}
                  hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
                >
                  <Heart
                    color={isFavorite(verse.id) ? Colors.primary : Colors.textMuted}
                    size={18}
                    fill={isFavorite(verse.id) ? Colors.primary : 'none'}
                  />
                </TouchableOpacity>
                <ChevronRight color={Colors.textMuted} size={16} />
              </View>
            </TouchableOpacity>
          ))}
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
    backgroundColor: 'rgba(193, 18, 31, 0.08)',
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
    backgroundColor: 'rgba(245, 158, 11, 0.1)',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
  },
  streakText: {
    fontSize: 13,
    fontWeight: '600' as const,
    color: Colors.streak,
  },
  heroCard: {
    borderRadius: 20,
    overflow: 'hidden',
    height: 340,
    marginBottom: 16,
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
    backgroundColor: 'rgba(193, 18, 31, 0.85)',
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
  recentSection: {
    marginBottom: 20,
  },
  recentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  recentTitle: {
    fontSize: 18,
    fontWeight: '700' as const,
    color: Colors.textPrimary,
    letterSpacing: -0.2,
  },
  recentCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  recentCardLast: {
    marginBottom: 0,
  },
  recentCardLeft: {
    marginRight: 14,
  },
  recentThumb: {
    width: 52,
    height: 52,
    borderRadius: 12,
  },
  recentCardContent: {
    flex: 1,
    marginRight: 10,
  },
  recentReference: {
    fontSize: 15,
    fontWeight: '700' as const,
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  recentPreview: {
    fontSize: 13,
    color: Colors.textSecondary,
    lineHeight: 18,
  },
  recentCardRight: {
    alignItems: 'center',
    gap: 10,
  },
});
