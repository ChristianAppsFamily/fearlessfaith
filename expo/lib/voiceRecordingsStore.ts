import AsyncStorage from '@react-native-async-storage/async-storage';
import * as FileSystem from 'expo-file-system/legacy';

export type VoiceRecording = {
  id: string;
  fileUri: string;
  title: string;
  createdAt: number;
};

const STORAGE_KEY = '@fearlessfaith/voice_recordings_v1';
const REL_DIR = 'voice-recordings';

function recordingsDir(): string {
  const base = FileSystem.documentDirectory;
  if (!base) return REL_DIR;
  return `${base}${REL_DIR}`;
}

async function ensureDir(): Promise<void> {
  const dir = recordingsDir();
  const info = await FileSystem.getInfoAsync(dir);
  if (!info.exists) {
    await FileSystem.makeDirectoryAsync(dir, { intermediates: true });
  }
}

export async function loadVoiceRecordings(): Promise<VoiceRecording[]> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as VoiceRecording[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function saveRecordingList(list: VoiceRecording[]): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

export async function persistNewRecording(
  tempUri: string,
  title: string,
): Promise<VoiceRecording> {
  await ensureDir();
  const id = `vr-${Date.now()}`;
  const dest = `${recordingsDir()}/${id}.m4a`;
  await FileSystem.copyAsync({ from: tempUri, to: dest });
  const item: VoiceRecording = {
    id,
    fileUri: dest,
    title,
    createdAt: Date.now(),
  };
  const list = await loadVoiceRecordings();
  list.unshift(item);
  await saveRecordingList(list);
  return item;
}

export async function removeVoiceRecording(id: string): Promise<void> {
  const list = await loadVoiceRecordings();
  const item = list.find((x) => x.id === id);
  if (item?.fileUri) {
    try {
      await FileSystem.deleteAsync(item.fileUri, { idempotent: true });
    } catch {
      /* ignore */
    }
  }
  await saveRecordingList(list.filter((x) => x.id !== id));
}
