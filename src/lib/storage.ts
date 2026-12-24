import type { ProgressState } from '../types/lesson';

const STORAGE_KEY = 'toan11_ck1_progress_v1';

export function createEmptyProgress(): ProgressState {
  return {
    version: 1,
    practice: {},
    examHistory: [],
    activeExam: null,
  };
}

export function loadProgress(): ProgressState {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return createEmptyProgress();
    }
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createEmptyProgress();
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    return {
      version: 1,
      practice: parsed.practice && typeof parsed.practice === 'object' ? parsed.practice : {},
      examHistory: Array.isArray(parsed.examHistory) ? parsed.examHistory : [],
      activeExam: parsed.activeExam && typeof parsed.activeExam === 'object' ? parsed.activeExam : null,
    };
  } catch {
    return createEmptyProgress();
  }
}

export function saveProgress(state: ProgressState): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or private-mode errors safely
  }
}

export function clearProgress(): ProgressState {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.removeItem(STORAGE_KEY);
    }
  } catch {
    // Ignore storage errors safely
  }
  return createEmptyProgress();
}
