export interface VocabularyItem {
  id: string;
  word: string;
  vietnamese: string;
  category: 'Activities' | 'Food' | 'Symbols' | 'Wishes';
  example: string;
  story: string;
  image: string;
}

export interface FSRSData {
  wordId: string;
  interval: number;
  repetition: number;
  ease: number;
  nextReview: number;
}

export interface UserStats {
  streak: number;
  mastery: number;
  badges: string[];
  lastStudyDate: string | null;
}
