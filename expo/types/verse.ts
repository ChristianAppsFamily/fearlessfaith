export interface Verse {
  id: string;
  reference: string;
  text: string;
  book: string;
  chapter: number;
  verseNumber: string;
  imageUrl: string;
}

export interface Commentary {
  verseId: string;
  explanation: string;
  lifeApplication: string;
  reflectionPrompt: string;
}

export interface VerseWithCommentary extends Verse {
  commentary: Commentary;
}
