import { useCallback, useEffect, useRef, useState } from 'react';
import { Alert } from 'react-native';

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

export function useVerseSpeech() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const isStoppingRef = useRef(false);

  useEffect(() => {
    return () => {
      void loadSpeechModule().then((Speech) => {
        Speech?.stop().catch(() => {});
      });
    };
  }, []);

  const speak = useCallback(async (text: string) => {
    try {
      const Speech = await loadSpeechModule();
      if (!Speech) {
        Alert.alert(
          'Listen',
          'Text-to-speech requires a fresh app install. Rebuild from the Expo project and try again.',
        );
        return;
      }

      if (isPlaying && !isStoppingRef.current) {
        isStoppingRef.current = true;
        await Speech.stop();
        setIsPlaying(false);
        setIsLoading(false);
        isStoppingRef.current = false;
        return;
      }

      if (isStoppingRef.current) {
        return;
      }

      setIsLoading(true);

      Speech.speak(text, {
        rate: 0.92,
        pitch: 1.0,
        language: 'en-US',
        onStart: () => {
          setIsPlaying(true);
          setIsLoading(false);
        },
        onDone: () => setIsPlaying(false),
        onStopped: () => setIsPlaying(false),
        onError: () => {
          setIsPlaying(false);
          setIsLoading(false);
        },
      });
    } catch {
      setIsLoading(false);
      setIsPlaying(false);
    }
  }, [isPlaying]);

  const stop = useCallback(async () => {
    try {
      const Speech = await loadSpeechModule();
      await Speech?.stop();
    } catch {
      /* ignore */
    }
    setIsPlaying(false);
    setIsLoading(false);
  }, []);

  return { isPlaying, isLoading, speak, stop };
}
