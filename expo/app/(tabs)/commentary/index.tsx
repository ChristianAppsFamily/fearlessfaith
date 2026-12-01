import React, { useRef, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  Animated,
  Platform,
} from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import {
  BookOpen,
  Lightbulb,
  Heart,
} from 'lucide-react-native';
import Colors from '@/constants/colors';
import { useApp } from '@/providers/AppProvider';

export default function CommentaryScreen() {
  const insets = useSafeAreaInsets();
  const { selectedVerse, toggleFavorite, isFavorite } = useApp();

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const favored = isFavorite(selectedVerse.id);

  useEffect(() => {
    fadeAnim.setValue(0);
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, [selectedVerse.id, fadeAnim]);

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.flex}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingTop: insets.top },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Verse Commentary</Text>
          <TouchableOpacity
            onPress={() => {
              if (Platform.OS !== 'web') {
                void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              }
              toggleFavorite(selectedVerse.id);
            }}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Heart
              color={favored ? Colors.primary : Colors.textMuted}
              size={22}
              fill={favored ? Colors.primary : 'none'}
            />
          </TouchableOpacity>
        </View>

        <Animated.View style={[styles.verseCard, { opacity: fadeAnim }]}>
          <Image
            source={{ uri: selectedVerse.imageUrl }}
            style={styles.verseImage}
            contentFit="cover"
          />
          <LinearGradient
            colors={['transparent', 'rgba(0,0,0,0.75)']}
            style={styles.verseGradient}
          />
          <View style={styles.verseContent}>
            <Text style={styles.verseReference}>
              {selectedVerse.reference}
            </Text>
            <Text style={styles.verseText} numberOfLines={3}>
              {selectedVerse.text}
            </Text>
          </View>
        </Animated.View>

        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <View style={[styles.sectionIcon, { backgroundColor: Colors.primaryLight }]}>
              <BookOpen color={Colors.primary} size={18} />
            </View>
            <Text style={styles.sectionTitle}>Explanation</Text>
          </View>
          <Text style={styles.sectionBody}>
            {selectedVerse.commentary.explanation}
          </Text>
        </View>

        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <View style={[styles.sectionIcon, { backgroundColor: Colors.streakBg }]}>
              <Lightbulb color={Colors.streak} size={18} />
            </View>
            <Text style={styles.sectionTitle}>Life Application</Text>
          </View>
          <Text style={styles.sectionBody}>
            {selectedVerse.commentary.lifeApplication}
          </Text>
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
  flex: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 16,
    paddingBottom: 12,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '700' as const,
    color: Colors.textPrimary,
    letterSpacing: -0.3,
  },
  verseCard: {
    borderRadius: 18,
    overflow: 'hidden',
    height: 180,
    marginBottom: 20,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
  verseImage: {
    ...StyleSheet.absoluteFillObject,
  },
  verseGradient: {
    ...StyleSheet.absoluteFillObject,
  },
  verseContent: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
  },
  verseReference: {
    color: Colors.white,
    fontSize: 18,
    fontWeight: '700' as const,
    marginBottom: 6,
  },
  verseText: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 14,
    lineHeight: 20,
    fontStyle: 'italic',
  },
  sectionCard: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 20,
    marginBottom: 14,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 10,
    elevation: 2,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 12,
  },
  sectionIcon: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: Colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700' as const,
    color: Colors.textPrimary,
  },
  sectionBody: {
    fontSize: 14,
    lineHeight: 22,
    color: Colors.textSecondary,
  },
});
