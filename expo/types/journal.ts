export interface JournalEntry {
  id: string;
  verseId: string;
  verseReference: string;
  prompt: string;
  text: string;
  createdAt: number;
  updatedAt: number;
}
