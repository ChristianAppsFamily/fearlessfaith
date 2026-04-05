import React, { useState, useRef, useCallback, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Animated,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import {
  BookOpen,
  Lightbulb,
  HelpCircle,
  PenLine,
  HandHeart,
  Heart,
} from 'lucide-react-native';
import Colors from '@/constants/colors';
import { useApp } from '@/providers/AppProvider';

export default function CommentaryScreen() {
  const insets = useSafeAreaInsets();
  const {
    selectedVerse,
    saveReflection,
    getReflection,
    incrementAmen,
    getAmenCount,
    toggleFavorite,
    isFavorite,
  } = useApp();

  const [reflectionText, setReflectionText] = useState<string>(
    getReflection(selectedVerse.id)
  );
  const amenScale = useRef(new Animated.Value(1)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  const amenCount = getAmenCount(selectedVerse.id);
  const favored = isFavorite(selectedVerse.id);

  useEffect(() => {
    setReflectionText(getReflection(selectedVerse.id));
  }, [selectedVerse.id, getReflection]);

  useEffect(() => {
    fadeAnim.setValue(0);
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, [selectedVerse.id, fadeAnim]);

  const handleAmen = useCallback(() => {
    if (Platform.OS !== 'web') {
      void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }
    Animated.sequence([
      Animated.timing(amenScale, {
        toValue: 1.2,
        duration: 120,
        useNativeDriver: true,
      }),
      Animated.timing(amenScale, {
        toValue: 1,
        duration: 120,
        useNativeDriver: true,
      }),
    ]).start();
    incrementAmen(selectedVerse.id);
  }, [selectedVerse.id, incrementAmen, amenScale]);

  const handleSaveReflection = useCallback(() => {
    if (Platform.OS !== 'web') {
      void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    saveReflection(selectedVerse.id, reflectionText);
  }, [selectedVerse.id, reflectionText, saveReflection]);

  return (
    <View style={styles.container}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={90}
      >
        <ScrollView
          style={styles.flex}
          contentContainerStyle={[
            styles.scrollContent,
            { paddingTop: insets.top },
          ]}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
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

          <View style={styles.sectionCard}>
            <View style={styles.sectionHeader}>
              <View style={[styles.sectionIcon, { backgroundColor: 'rgba(99, 102, 241, 0.1)' }]}>
                <HelpCircle color="#6366F1" size={18} />
              </View>
              <Text style={styles.sectionTitle}>Reflection Prompt</Text>
            </View>
            <Text style={styles.sectionBodyItalic}>
              {selectedVerse.commentary.reflectionPrompt}
            </Text>
          </View>

          <View style={styles.reflectionCard}>
            <View style={styles.sectionHeader}>
              <View style={[styles.sectionIcon, { backgroundColor: Colors.primaryLight }]}>
                <PenLine color={Colors.primary} size={18} />
              </View>
              <Text style={styles.sectionTitle}>Write Your Reflection</Text>
            </View>
            <TextInput
              style={styles.reflectionInput}
              multiline
              placeholder="What does this verse mean to you today?"
              placeholderTextColor={Colors.textMuted}
              value={reflectionText}
              onChangeText={setReflectionText}
              textAlignVertical="top"
              testID="reflection-input"
            />
            <TouchableOpacity
              style={styles.saveButton}
              onPress={handleSaveReflection}
              activeOpacity={0.8}
              testID="save-reflection-button"
            >
              <Text style={styles.saveButtonText}>Save Reflection</Text>
            </TouchableOpacity>
          </View>

          <Animated.View
            style={[
              styles.amenContainer,
              { transform: [{ scale: amenScale }] },
            ]}
          >
            <TouchableOpacity
              style={styles.amenButton}
              onPress={handleAmen}
              activeOpacity={0.85}
              testID="amen-button"
            >
              <HandHeart color={Colors.white} size={24} />
              <Text style={styles.amenText}>Amen</Text>
              {amenCount > 0 && (
                <View style={styles.amenBadge}>
                  <Text style={styles.amenBadgeText}>{amenCount}</Text>
                </View>
              )}
            </TouchableOpacity>
          </Animated.View>

          <View style={{ height: 40 }} />
        </ScrollView>
      </KeyboardAvoidingView>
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
  sectionBodyItalic: {
    fontSize: 14,
    lineHeight: 22,
    color: Colors.textSecondary,
    fontStyle: 'italic',
  },
  reflectionCard: {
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
  reflectionInput: {
    backgroundColor: Colors.background,
    borderRadius: 12,
    padding: 16,
    fontSize: 14,
    lineHeight: 20,
    color: Colors.textPrimary,
    minHeight: 100,
    marginBottom: 14,
  },
  saveButton: {
    backgroundColor: Colors.textPrimary,
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
  },
  saveButtonText: {
    color: Colors.white,
    fontSize: 14,
    fontWeight: '600' as const,
  },
  amenContainer: {
    alignItems: 'center',
    marginBottom: 10,
  },
  amenButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    backgroundColor: Colors.primary,
    paddingVertical: 16,
    paddingHorizontal: 40,
    borderRadius: 50,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 16,
    elevation: 6,
  },
  amenText: {
    color: Colors.white,
    fontSize: 18,
    fontWeight: '700' as const,
    letterSpacing: 0.5,
  },
  amenBadge: {
    backgroundColor: 'rgba(255,255,255,0.25)',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 12,
  },
  amenBadgeText: {
    color: Colors.white,
    fontSize: 12,
    fontWeight: '700' as const,
  },
});
