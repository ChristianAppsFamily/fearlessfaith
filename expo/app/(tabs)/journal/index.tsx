import React, { useCallback } from 'react';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { Cross, ChevronRight, NotebookPen, Plus } from 'lucide-react-native';
import Colors from '@/constants/colors';
import { useApp } from '@/providers/AppProvider';
import type { JournalEntry } from '@/types/journal';

function formatEntryDate(timestamp: number): string {
  return new Date(timestamp).toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export default function JournalScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { selectedVerse, journalEntries } = useApp();

  const prompt = selectedVerse.commentary.reflectionPrompt;

  const handleCreate = useCallback(() => {
    if (Platform.OS !== 'web') {
      void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    router.push('/(tabs)/journal/compose');
  }, [router]);

  const handleOpenEntry = useCallback(
    (entry: JournalEntry) => {
      if (Platform.OS !== 'web') {
        void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      }
      router.push({
        pathname: '/(tabs)/journal/compose',
        params: { id: entry.id },
      });
    },
    [router],
  );

  const renderEntry = useCallback(
    ({ item }: { item: JournalEntry }) => (
      <TouchableOpacity
        style={styles.entryCard}
        onPress={() => handleOpenEntry(item)}
        activeOpacity={0.8}
        testID={`journal-entry-${item.id}`}
      >
        <View style={styles.entryHeader}>
          <Text style={styles.entryReference}>{item.verseReference}</Text>
          <Text style={styles.entryDate}>{formatEntryDate(item.createdAt)}</Text>
        </View>
        <Text style={styles.entryPreview} numberOfLines={3}>
          {item.text}
        </Text>
        <ChevronRight color={Colors.textMuted} size={18} style={styles.entryChevron} />
      </TouchableOpacity>
    ),
    [handleOpenEntry],
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={journalEntries}
        keyExtractor={(item) => item.id}
        renderItem={renderEntry}
        contentContainerStyle={[
          styles.listContent,
          {
            paddingTop: insets.top,
            paddingBottom: insets.bottom + 100,
          },
          journalEntries.length === 0 && styles.listContentEmpty,
        ]}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <>
            <View style={styles.header}>
              <View style={styles.headerLeft}>
                <View style={styles.logoContainer}>
                  <Cross color={Colors.primary} size={20} />
                </View>
                <View>
                  <Text style={styles.headerTitle}>Journal</Text>
                  <Text style={styles.headerSubtitle}>Your reflections</Text>
                </View>
              </View>
            </View>

            <View style={styles.promptCard}>
              <View style={styles.promptLabelRow}>
                <NotebookPen color={Colors.primary} size={16} />
                <Text style={styles.promptLabel}>Today&apos;s Prompt</Text>
              </View>
              <Text style={styles.promptText}>{prompt}</Text>
            </View>

            <Text style={styles.listTitle}>
              {journalEntries.length === 0 ? 'Journal Entries' : `${journalEntries.length} ${journalEntries.length === 1 ? 'Entry' : 'Entries'}`}
            </Text>
          </>
        }
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyTitle}>No entries yet</Text>
            <Text style={styles.emptySubtitle}>
              Tap the + button in the bottom corner to write your first journal entry.
            </Text>
          </View>
        }
      />

      <TouchableOpacity
        style={[styles.fab, { bottom: insets.bottom + 72, right: 20 }]}
        onPress={handleCreate}
        activeOpacity={0.85}
        testID="journal-create-button"
      >
        <Plus color={Colors.white} size={26} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  listContent: {
    paddingHorizontal: 20,
  },
  listContentEmpty: {
    flexGrow: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 16,
    paddingBottom: 20,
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
  promptCard: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 10,
    elevation: 2,
  },
  promptLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 8,
  },
  promptLabel: {
    fontSize: 12,
    fontWeight: '700' as const,
    color: Colors.primary,
    letterSpacing: 0.4,
    textTransform: 'uppercase',
  },
  promptText: {
    fontSize: 14,
    lineHeight: 22,
    color: Colors.textSecondary,
    fontStyle: 'italic',
  },
  fab: {
    position: 'absolute',
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.38,
    shadowRadius: 14,
    elevation: 8,
  },
  listTitle: {
    fontSize: 13,
    fontWeight: '700' as const,
    color: Colors.textMuted,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    marginBottom: 12,
  },
  entryCard: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 10,
    elevation: 2,
  },
  entryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
    paddingRight: 24,
  },
  entryReference: {
    fontSize: 15,
    fontWeight: '700' as const,
    color: Colors.textPrimary,
    flex: 1,
  },
  entryDate: {
    fontSize: 12,
    color: Colors.textMuted,
    marginLeft: 8,
  },
  entryPreview: {
    fontSize: 14,
    lineHeight: 21,
    color: Colors.textSecondary,
    paddingRight: 24,
  },
  entryChevron: {
    position: 'absolute',
    right: 16,
    top: '50%',
    marginTop: -9,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 40,
    paddingHorizontal: 12,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: '700' as const,
    color: Colors.textPrimary,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    lineHeight: 21,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
});
