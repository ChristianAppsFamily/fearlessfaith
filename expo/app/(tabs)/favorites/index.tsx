import React, { useCallback } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { Image } from 'expo-image';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { Heart, BookOpen, ChevronRight } from 'lucide-react-native';
import Colors from '@/constants/colors';
import { useApp } from '@/providers/AppProvider';
import { VERSES } from '@/mocks/verses';
import { VerseWithCommentary } from '@/types/verse';

export default function FavoritesScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { favorites, toggleFavorite, setSelectedVerse } = useApp();

  const favoriteVerses = VERSES.filter((v) => favorites.includes(v.id));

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

  const handleRemoveFavorite = useCallback(
    (verseId: string) => {
      if (Platform.OS !== 'web') {
        void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      }
      toggleFavorite(verseId);
    },
    [toggleFavorite]
  );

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
          <Text style={styles.headerTitle}>Favorites</Text>
          <Text style={styles.headerCount}>
            {favoriteVerses.length} verse
            {favoriteVerses.length !== 1 ? 's' : ''} saved
          </Text>
        </View>

        {favoriteVerses.length === 0 ? (
          <View style={styles.emptyState}>
            <View style={styles.emptyIconContainer}>
              <Heart color={Colors.textMuted} size={40} />
            </View>
            <Text style={styles.emptyTitle}>No saved verses yet</Text>
            <Text style={styles.emptySubtitle}>
              Tap the heart icon on any verse to save it here for quick access
            </Text>
          </View>
        ) : (
          favoriteVerses.map((verse, index) => (
            <TouchableOpacity
              key={verse.id}
              style={[
                styles.card,
                index === favoriteVerses.length - 1 && styles.cardLast,
              ]}
              onPress={() => handleVersePress(verse)}
              activeOpacity={0.7}
              testID={`favorite-verse-${verse.id}`}
            >
              <Image
                source={{ uri: verse.imageUrl }}
                style={styles.cardImage}
                contentFit="cover"
              />
              <View style={styles.cardContent}>
                <View style={styles.cardTop}>
                  <View style={styles.cardBookBadge}>
                    <BookOpen color={Colors.primary} size={12} />
                    <Text style={styles.cardBookText}>{verse.book}</Text>
                  </View>
                  <TouchableOpacity
                    onPress={() => handleRemoveFavorite(verse.id)}
                    hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
                  >
                    <Heart
                      color={Colors.primary}
                      size={20}
                      fill={Colors.primary}
                    />
                  </TouchableOpacity>
                </View>
                <Text style={styles.cardReference}>{verse.reference}</Text>
                <Text style={styles.cardPreview} numberOfLines={2}>
                  {verse.text}
                </Text>
                <View style={styles.cardFooter}>
                  <Text style={styles.readMore}>Read commentary</Text>
                  <ChevronRight color={Colors.primary} size={14} />
                </View>
              </View>
            </TouchableOpacity>
          ))
        )}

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
    paddingTop: 16,
    paddingBottom: 16,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '700' as const,
    color: Colors.textPrimary,
    letterSpacing: -0.3,
  },
  headerCount: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginTop: 4,
    fontWeight: '500' as const,
  },
  emptyState: {
    alignItems: 'center',
    paddingTop: 80,
    paddingHorizontal: 40,
  },
  emptyIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 2,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700' as const,
    color: Colors.textPrimary,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
  },
  card: {
    backgroundColor: Colors.white,
    borderRadius: 18,
    overflow: 'hidden',
    marginBottom: 14,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 3,
  },
  cardLast: {
    marginBottom: 0,
  },
  cardImage: {
    width: '100%',
    height: 120,
  },
  cardContent: {
    padding: 16,
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  cardBookBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: Colors.primaryLight,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  cardBookText: {
    fontSize: 11,
    fontWeight: '600' as const,
    color: Colors.primary,
  },
  cardReference: {
    fontSize: 17,
    fontWeight: '700' as const,
    color: Colors.textPrimary,
    marginBottom: 6,
  },
  cardPreview: {
    fontSize: 13,
    color: Colors.textSecondary,
    lineHeight: 19,
    marginBottom: 10,
  },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  readMore: {
    fontSize: 13,
    fontWeight: '600' as const,
    color: Colors.primary,
  },
});
