import { Audio } from 'expo-av';
import { useFocusEffect, useRouter } from 'expo-router';
import { Trash2 } from 'lucide-react-native';
import React, { useCallback, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Colors from '@/constants/colors';
import {
  loadVoiceRecordings,
  removeVoiceRecording,
  type VoiceRecording,
} from '@/lib/voiceRecordingsStore';

export default function VoiceRecordingsScreen() {
  const router = useRouter();
  const [items, setItems] = useState<VoiceRecording[]>([]);
  const [loading, setLoading] = useState(true);
  const [playingId, setPlayingId] = useState<string | null>(null);
  const soundRef = useRef<Audio.Sound | null>(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const list = await loadVoiceRecordings();
      setItems(list);
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      void refresh();
      return () => {
        void soundRef.current?.unloadAsync().catch(() => {});
        soundRef.current = null;
        setPlayingId(null);
      };
    }, [refresh]),
  );

  const stopPlayback = useCallback(async () => {
    try {
      if (soundRef.current) {
        await soundRef.current.stopAsync();
        await soundRef.current.unloadAsync();
      }
    } catch {
      /* ignore */
    }
    soundRef.current = null;
    setPlayingId(null);
  }, []);

  const playItem = useCallback(
    async (item: VoiceRecording) => {
      if (playingId === item.id) {
        await stopPlayback();
        return;
      }
      await stopPlayback();
      try {
        await Audio.setAudioModeAsync({
          allowsRecordingIOS: false,
          playsInSilentModeIOS: true,
        });
        const { sound: next } = await Audio.Sound.createAsync(
          { uri: item.fileUri },
          { shouldPlay: true },
        );
        soundRef.current = next;
        next.setOnPlaybackStatusUpdate((status) => {
          if (!status.isLoaded) return;
          if (status.didJustFinish) {
            void stopPlayback();
          }
        });
        setPlayingId(item.id);
      } catch {
        Alert.alert('Playback', 'Could not play this recording.');
      }
    },
    [playingId, stopPlayback],
  );

  const confirmDelete = (item: VoiceRecording) => {
    Alert.alert('Delete recording', 'Remove this recording from your device?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          if (playingId === item.id) await stopPlayback();
          await removeVoiceRecording(item.id);
          await refresh();
        },
      },
    ]);
  };

  return (
    <View style={styles.root}>
      {loading ? (
        <View style={styles.centered}>
          <ActivityIndicator color={Colors.primary} />
        </View>
      ) : items.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyTitle}>No recordings yet</Text>
          <Text style={styles.emptyBody}>
            Use Record on the main Verses screen to capture a voice note. Recordings
            stay on this device only.
          </Text>
          <Pressable
            onPress={() => router.back()}
            style={({ pressed }) => [styles.backBtn, pressed && { opacity: 0.9 }]}
          >
            <Text style={styles.backBtnText}>Go back</Text>
          </Pressable>
        </View>
      ) : (
        <FlatList
          data={items}
          keyExtractor={(it) => it.id}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <View style={styles.row}>
              <Pressable
                onPress={() => void playItem(item)}
                style={({ pressed }) => [styles.playArea, pressed && { opacity: 0.92 }]}
              >
                <Text style={styles.rowTitle} numberOfLines={2}>
                  {playingId === item.id ? 'Playing…' : item.title}
                </Text>
                <Text style={styles.rowHint}>
                  {playingId === item.id ? 'Tap to stop' : 'Tap to play'}
                </Text>
              </Pressable>
              <Pressable
                onPress={() => confirmDelete(item)}
                hitSlop={10}
                style={({ pressed }) => [styles.trash, pressed && { opacity: 0.75 }]}
              >
                <Trash2 size={20} color={Colors.primary} />
              </Pressable>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.background },
  centered: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  list: { padding: 20, paddingBottom: 40 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: Colors.white,
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginBottom: 12,
    shadowColor: Colors.shadow,
    shadowOpacity: 0.06,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  playArea: { flex: 1 },
  rowTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  rowHint: {
    marginTop: 4,
    fontSize: 12,
    color: Colors.textMuted,
  },
  trash: { padding: 6 },
  empty: {
    flex: 1,
    paddingHorizontal: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.textPrimary,
    textAlign: 'center',
    marginBottom: 12,
  },
  emptyBody: {
    fontSize: 15,
    lineHeight: 22,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  backBtn: {
    marginTop: 22,
    backgroundColor: Colors.primary,
    paddingHorizontal: 22,
    paddingVertical: 12,
    borderRadius: 999,
  },
  backBtnText: {
    color: Colors.white,
    fontWeight: '700',
    fontSize: 14,
  },
});
