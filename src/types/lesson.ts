export type QuestionType = 'DT1' | 'DT2' | 'DT3' | 'TL';
export type DifficultyLevel = 'B' | 'H' | 'V';
export type FigureType = 'chop' | 'tudien' | 'langtru' | 'hop';
export type TabId = 'roadmap' | 'study' | 'exam' | 'formulas' | 'results';

export interface Chapter {
  id: number;
  title: string;
}

export interface ContentTopic {
  id: number;
  chapter: number;
  title: string;
  focus: string;
  theory: string;
  methods?: string[];
}

export interface Example {
  contentId: number;
  question: string;
  steps?: string[];
}

export interface StatementMeta {
  contentId: number | null;
  level: DifficultyLevel | null;
}

export interface LessonItem {
  id: string;
  type: QuestionType;
  contentId: number | null;
  level: DifficultyLevel | null;
  supplementary?: boolean;
  question_number?: number;
  question: string;
  options?: string[];
  answer?: number;
  statements?: string[];
  answers?: boolean[];
  statementMeta?: StatementMeta[];
  solution?: string;
  figure?: FigureType;
}

export interface ExamDef {
  id: string;
  title: string;
  items: string[];
}

export interface BlueprintSlot {
  number: number;
  type: QuestionType;
  contentId: number | null;
  level: DifficultyLevel | null;
  points: number;
  pool: string[];
}

export interface LessonData {
  title: string;
  school: string;
  durationMinutes: number;
  chapters: Chapter[];
  contents: ContentTopic[];
  examples: Example[];
  items: LessonItem[];
  exams: ExamDef[];
  blueprint: BlueprintSlot[];
}

export interface PracticeRecord {
  itemId: string;
  type: QuestionType;
  attempts: number;
  lastAnswer: number | (boolean | null)[] | string | number | null;
  lastScore: number; // 0..maxPoints
  maxPoints: number;
  correct: boolean; // full score for DT1/DT3/TL(0.5), or >=3/4? We track per-statement for DT2!
  statementResults?: boolean[]; // for DT2
  selfScore?: 0 | 0.25 | 0.5; // for TL
  updatedAt: number;
}

export interface ExamAttemptItemAnswer {
  dt1?: number;
  dt2?: (boolean | null)[];
  dt3?: string;
  tlSelfScore?: 0 | 0.25 | 0.5 | null;
}

export interface ExamAttempt {
  id: string;
  examKey: string; // 'DE01' | 'DE02' | 'MIX'
  title: string;
  itemIds: string[];
  answers: Record<string, ExamAttemptItemAnswer>;
  autoScore: number; // DT1 + DT2 + DT3
  tlScore: number; // Sum of self-graded TL scores
  tlGradedCount: number;
  tlTotalCount: number;
  totalScore: number; // autoScore + tlScore
  durationSecondsUsed: number;
  submittedAt: number;
}

export interface ActiveExamSession {
  examKey: string;
  title: string;
  itemIds: string[];
  answers: Record<string, ExamAttemptItemAnswer>;
  startedAt: number;
  endsAt: number;
  currentIndex: number;
}

export interface ProgressState {
  version: number;
  practice: Record<string, PracticeRecord>;
  examHistory: ExamAttempt[];
  activeExam: ActiveExamSession | null;
}

export const LEVEL_LABELS: Record<DifficultyLevel, string> = {
  B: 'Biết',
  H: 'Hiểu',
  V: 'Vận dụng',
};

export const TYPE_LABELS: Record<QuestionType, string> = {
  DT1: 'Trắc nghiệm 4 lựa chọn',
  DT2: 'Đúng / Sai',
  DT3: 'Trả lời ngắn',
  TL: 'Tự luận',
};

export const TYPE_SHORT_LABELS: Record<QuestionType, string> = {
  DT1: 'DT1 · Chọn 1',
  DT2: 'DT2 · Đ/S',
  DT3: 'DT3 · Ngắn',
  TL: 'TL · Tự luận',
};

export const FIGURE_LABELS: Record<FigureType, string> = {
  chop: 'Hình chóp S.ABCD',
  tudien: 'Hình tứ diện ABCD',
  langtru: "Hình lăng trụ ABC.A'B'C'",
  hop: "Hình hộp ABCD.A'B'C'D'",
};
