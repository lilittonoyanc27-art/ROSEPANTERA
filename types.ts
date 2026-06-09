/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface WordPair {
  russian: string;
  english: string;
  emoji?: string;
}

export interface DragMatchQuestion {
  pairs: WordPair[];
}

export interface WordScrambleQuestion {
  russian: string;
  russianDesc: string;
  correctWord: string; // e.g. "FAMILY"
  scrambledLetters: string[];
}

export interface BalloonPopQuestion {
  russian: string;
  options: { text: string; isCorrect: boolean }[];
}

export interface TrueFalseQuestion {
  englishPhrase: string;
  russianTranslation: string;
  isCorrect: boolean;
}

export interface EmojiGuessQuestion {
  emoji: string;
  russian: string;
  options: string[];
  correctAnswer: string;
}

export interface MemoryCard {
  id: string;
  word: string;
  matchValue: string; // The corresponding word in other language
  language: "ru" | "en";
  isFlipped: boolean;
  isMatched: boolean;
}

export interface FillBlankQuestion {
  sentence: string; // e.g. "I love my F_MILY" or "H_llo"
  russian: string;
  missingChar: string; // "A" or "e"
  options: string[];
  fullCorrectWord: string;
}

export interface AudioGuessQuestion {
  englishWord: string;
  russianOptions: string[];
  correctRussianAnswer: string;
}

export interface SentenceBuilderQuestion {
  russianSentence: string;
  correctSentence: string[]; // ["I", "am", "a", "student"]
  scrambledCards: string[];
}

export interface FinaleQuestion {
  prompt: string;
  options: string[];
  correctIndex: number;
}

export interface GameLevelDef {
  id: number;
  title: string;
  description: string;
  shortDesc: string;
  icon: string;
  badge: string;
}

export interface UserStats {
  score: number;
  completedLevels: number[];
  levelScores: Record<number, number>; // levelId -> percentage (0-100)
  totalCorrect: number;
  totalAnswered: number;
  gems: number;
}
