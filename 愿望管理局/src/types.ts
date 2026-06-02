/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ChoiceImpact {
  happiness: number;
  order: number;
  risk: number;
  feedback: string;
  feedbackEn?: string;
  feedbackKo?: string;
}

export interface WishChoice {
  approve: ChoiceImpact;
  reject: ChoiceImpact;
  modify: ChoiceImpact & { actionName: string; actionNameEn?: string; actionNameKo?: string };
}

export interface ApplicantWish {
  id: string;
  name: string;
  nameEn?: string;
  nameKo?: string;
  age: number;
  category: string;
  categoryEn?: string;
  categoryKo?: string;
  avatarSeed: string; // for cute pixel/terminal avatar styling
  title: string;
  titleEn?: string;
  titleKo?: string;
  content: string;
  contentEn?: string;
  contentKo?: string;
  dossierId: string; // e.g. "REQ-2026-X83"
  choices: WishChoice;
}

export interface GameStats {
  happiness: number;
  order: number;
  risk: number;
}

export type GameScreen = 'start' | 'briefing' | 'playing' | 'ending';

export interface AuditRecord {
  wishId: string;
  wishTitle: string;
  wishTitleEn?: string;
  wishTitleKo?: string;
  decision: 'approve' | 'reject' | 'modify';
  statsBefore: GameStats;
  statsAfter: GameStats;
  feedback: string;
  feedbackEn?: string;
  feedbackKo?: string;
}

export interface TerminalMessage {
  id: string;
  sender: 'user' | 'system' | 'ai';
  text: string;
  timestamp: string;
}

export interface FAQItem {
  id: string;
  category?: 'immersive' | 'academic';
  question: string;
  questionEn?: string;
  questionKo?: string;
  summary: string;
  summaryEn?: string;
  summaryKo?: string;
  answer: string;
  answerEn?: string;
  answerKo?: string;
}
