import React from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Mic, Pause, Play, Square } from 'lucide-react-native';
import Colors from '@/constants/colors';
import { useVoiceRecorder } from '@/hooks/useVoiceRecorder';
import type { useVerseSpeech } from '@/hooks/useVerseSpeech';

type SpeechApi = ReturnType<typeof useVerseSpeech>;

type ListenRecordButtonsProps = {
  speakText: string;
  speech: SpeechApi;
  recordingDefaultTitle: string;
};

export default function ListenRecordButtons({
  speakText,
  speech,
  recordingDefaultTitle,
}: ListenRecordButtonsProps) {
  const recorder = useVoiceRecorder();

  const onListen = () => {
    void speech.speak(speakText);
  };

  const onRecord = () => {
    void speech.stop();
    void recorder.toggle(recordingDefaultTitle);
  };

  return (
    <View style={styles.row}>
      <Pressable
        onPress={onListen}
        style={({ pressed }) => [
          styles.button,
          styles.listenButton,
          pressed && styles.pressed,
        ]}
        testID="listen-button"
      >
        {speech.isLoading ? (
          <ActivityIndicator color={Colors.white} size="small" />
        ) : speech.isPlaying ? (
          <Pause color={Colors.white} size={18} fill={Colors.white} />
        ) : (
          <Play color={Colors.white} size={18} fill={Colors.white} />
        )}
        <Text style={styles.buttonText}>
          {speech.isPlaying ? 'Pause' : 'Listen'}
        </Text>
      </Pressable>

      <Pressable
        onPress={onRecord}
        disabled={recorder.busy && !recorder.isRecording}
        style={({ pressed }) => [
          styles.button,
          recorder.isRecording ? styles.recordButtonActive : styles.recordButton,
          pressed && styles.pressed,
          recorder.busy && !recorder.isRecording && styles.disabled,
        ]}
        testID="record-button"
      >
        {recorder.busy && !recorder.isRecording ? (
          <ActivityIndicator color={Colors.white} size="small" />
        ) : recorder.isRecording ? (
          <Square color={Colors.white} size={16} fill={Colors.white} />
        ) : (
          <Mic color={Colors.white} size={18} />
        )}
        <Text style={styles.buttonText}>
          {recorder.isRecording ? 'Stop' : 'Record'}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 16,
  },
  button: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: 14,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 3,
  },
  listenButton: {
    backgroundColor: Colors.primary,
  },
  recordButton: {
    backgroundColor: Colors.textPrimary,
  },
  recordButtonActive: {
    backgroundColor: '#6366F1',
  },
  buttonText: {
    color: Colors.white,
    fontSize: 15,
    fontWeight: '600' as const,
  },
  pressed: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },
  disabled: {
    opacity: 0.6,
  },
});
