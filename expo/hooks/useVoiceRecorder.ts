import { Audio } from 'expo-av';
import { useCallback, useRef, useState } from 'react';
import { Alert, Linking, Platform } from 'react-native';
import { persistNewRecording } from '@/lib/voiceRecordingsStore';

type SpeechModule = typeof import('expo-speech');

async function loadSpeechModule(): Promise<SpeechModule | null> {
  try {
    const { requireOptionalNativeModule } = await import('expo-modules-core');
    if (!requireOptionalNativeModule('ExpoSpeech')) {
      return null;
    }
    return await import('expo-speech');
  } catch {
    return null;
  }
}

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function resetPlaybackMode(): Promise<void> {
  try {
    await Audio.setAudioModeAsync({
      allowsRecordingIOS: false,
      playsInSilentModeIOS: true,
    });
  } catch {
    /* ignore */
  }
}

async function prepareAndStartRecording(): Promise<Audio.Recording> {
  await Audio.setAudioModeAsync({
    allowsRecordingIOS: true,
    playsInSilentModeIOS: true,
  });
  const recording = new Audio.Recording();
  await recording.prepareToRecordAsync(
    Audio.RecordingOptionsPresets.HIGH_QUALITY,
  );
  await recording.startAsync();
  return recording;
}

export function useVoiceRecorder() {
  const recordingRef = useRef<Audio.Recording | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [busy, setBusy] = useState(false);

  const stopAndSave = useCallback(async (defaultTitle: string) => {
    const rec = recordingRef.current;
    recordingRef.current = null;
    if (!rec) {
      setIsRecording(false);
      return;
    }
    setBusy(true);
    try {
      await rec.stopAndUnloadAsync();
      const uri = rec.getURI();
      if (!uri) {
        Alert.alert('Recording', 'Could not read the recording file.');
        return;
      }
      const title =
        defaultTitle.trim().length > 0
          ? `${defaultTitle.trim()} · ${new Date().toLocaleString()}`
          : `Voice recording · ${new Date().toLocaleString()}`;
      await persistNewRecording(uri, title);
      Alert.alert(
        'Saved',
        'Your recording was saved. Open My Voice Recordings in Settings to play or delete it.',
      );
    } catch {
      Alert.alert('Recording', 'Something went wrong saving your recording.');
    } finally {
      setBusy(false);
      setIsRecording(false);
      await resetPlaybackMode();
    }
  }, []);

  const start = useCallback(async () => {
    if (busy || isRecording) return;
    setBusy(true);
    try {
      const Speech = await loadSpeechModule();
      await Speech?.stop().catch(() => {});

      let permission = await Audio.getPermissionsAsync();
      if (!permission.granted) {
        if (permission.canAskAgain === false) {
          Alert.alert(
            'Microphone',
            'Please allow microphone access in Settings to record.',
            [
              { text: 'Cancel', style: 'cancel' },
              { text: 'Open Settings', onPress: () => void Linking.openSettings() },
            ],
          );
          return;
        }
        permission = await Audio.requestPermissionsAsync();
        if (!permission.granted) {
          Alert.alert(
            'Microphone',
            'Please allow microphone access in Settings to record.',
          );
          return;
        }
        await wait(350);
      }

      let recording: Audio.Recording;
      try {
        recording = await prepareAndStartRecording();
      } catch {
        await resetPlaybackMode();
        await wait(400);
        recording = await prepareAndStartRecording();
      }

      recordingRef.current = recording;
      setIsRecording(true);
    } catch {
      await resetPlaybackMode();
      Alert.alert('Recording', 'Could not start recording. Please try again.');
    } finally {
      setBusy(false);
    }
  }, [busy, isRecording]);

  const toggle = useCallback(
    async (defaultTitle: string) => {
      if (Platform.OS === 'web') {
        Alert.alert('Recording', 'Voice recording is not available on web.');
        return;
      }
      if (isRecording) {
        await stopAndSave(defaultTitle);
        return;
      }
      await start();
    },
    [isRecording, start, stopAndSave],
  );

  return { isRecording, busy, toggle };
}
