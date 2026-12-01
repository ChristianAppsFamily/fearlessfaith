import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  View,
  ScrollView,
  TouchableOpacity,
  InteractionManager,
  Platform,
  Alert,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { ArrowLeft, Trash2 } from 'lucide-react-native';
import ParchmentTextInput from '@/components/ParchmentTextInput';
import Colors from '@/constants/colors';
import { useApp } from '@/providers/AppProvider';

export default function JournalComposeScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const {
    selectedVerse,
    journalEntries,
    addJournalEntry,
    updateJournalEntry,
    deleteJournalEntry,
  } = useApp();

  const existingEntry = useMemo(
    () => (id ? journalEntries.find((entry) => entry.id === id) : undefined),
    [id, journalEntries],
  );

  const prompt = existingEntry?.prompt ?? selectedVerse.commentary.reflectionPrompt;
  const verseReference = existingEntry?.verseReference ?? selectedVerse.reference;
  const verseId = existingEntry?.verseId ?? selectedVerse.id;

  const [text, setText] = useState(existingEntry?.text ?? '');
  const [saved, setSaved] = useState(false);
  const inputRef = useRef<TextInput>(null);

  useEffect(() => {
    setText(existingEntry?.text ?? '');
    setSaved(false);
  }, [existingEntry?.id, existingEntry?.text]);

  useEffect(() => {
    if (id) return;
    const task = InteractionManager.runAfterInteractions(() => {
      setTimeout(() => inputRef.current?.focus(), 150);
    });
    return () => task.cancel();
  }, [id]);

  const handleBack = useCallback(() => {
    router.back();
  }, [router]);

  const handleSave = useCallback(() => {
    if (!text.trim()) {
      Alert.alert('Journal', 'Please write something before saving.');
      return;
    }

    if (Platform.OS !== 'web') {
      void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }

    if (existingEntry) {
      updateJournalEntry(existingEntry.id, text);
    } else {
      addJournalEntry({
        verseId,
        verseReference,
        prompt,
        text,
      });
    }

    setSaved(true);
    setTimeout(() => {
      router.back();
    }, 350);
  }, [
    text,
    existingEntry,
    updateJournalEntry,
    addJournalEntry,
    verseId,
    verseReference,
    prompt,
    router,
  ]);

  const handleDelete = useCallback(() => {
    if (!existingEntry) return;

    Alert.alert('Delete entry', 'Remove this journal entry?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          deleteJournalEntry(existingEntry.id);
          router.back();
        },
      },
    ]);
  }, [existingEntry, deleteJournalEntry, router]);

  return (
    <View style={styles.container}>
      <View style={styles.flex}>
        <View style={[styles.topBar, { paddingTop: insets.top + 8 }]}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={handleBack}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <ArrowLeft color={Colors.textPrimary} size={22} />
          </TouchableOpacity>
          <Text style={styles.topBarTitle}>
            {existingEntry ? 'Edit Entry' : 'New Entry'}
          </Text>
          {existingEntry ? (
            <TouchableOpacity
              style={styles.deleteButton}
              onPress={handleDelete}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <Trash2 color={Colors.primary} size={20} />
            </TouchableOpacity>
          ) : (
            <View style={styles.deleteButtonPlaceholder} />
          )}
        </View>

        <ScrollView
          style={styles.flex}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="interactive"
          automaticallyAdjustKeyboardInsets
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.reference}>{verseReference}</Text>

          <View style={styles.promptCard}>
            <Text style={styles.promptLabel}>Reflection Prompt</Text>
            <Text style={styles.promptText}>{prompt}</Text>
          </View>

          <ParchmentTextInput
            ref={inputRef}
            placeholder="Write your reflection here..."
            placeholderTextColor="rgba(61, 52, 40, 0.45)"
            value={text}
            onChangeText={setText}
            testID="journal-compose-input"
          />

          <TouchableOpacity
            style={[styles.saveButton, saved && styles.saveButtonSaved]}
            onPress={handleSave}
            activeOpacity={0.85}
            testID="journal-compose-save"
          >
            <Text style={styles.saveButtonText}>
              {saved ? 'Saved!' : existingEntry ? 'Update Entry' : 'Save Entry'}
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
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
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingBottom: 12,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  topBarTitle: {
    fontSize: 17,
    fontWeight: '700' as const,
    color: Colors.textPrimary,
  },
  deleteButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  deleteButtonPlaceholder: {
    width: 40,
    height: 40,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  reference: {
    fontSize: 18,
    fontWeight: '700' as const,
    color: Colors.textPrimary,
    marginBottom: 14,
  },
  promptCard: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
  },
  promptLabel: {
    fontSize: 12,
    fontWeight: '700' as const,
    color: Colors.primary,
    letterSpacing: 0.4,
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  promptText: {
    fontSize: 14,
    lineHeight: 22,
    color: Colors.textSecondary,
    fontStyle: 'italic',
  },
  saveButton: {
    backgroundColor: Colors.primary,
    borderRadius: 14,
    paddingVertical: 15,
    alignItems: 'center',
  },
  saveButtonSaved: {
    backgroundColor: Colors.success,
  },
  saveButtonText: {
    color: Colors.white,
    fontSize: 15,
    fontWeight: '600' as const,
  },
});
