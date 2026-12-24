import { data, getBlueprintSlots, itemById } from './data';
import type {
  DifficultyLevel,
  ExamAttempt,
  ExamAttemptItemAnswer,
  LessonItem,
  PracticeRecord,
  ProgressState,
  QuestionType,
} from '../types/lesson';

export const TYPE_MAX_POINTS: Record<QuestionType, number> = {
  DT1: 0.25,
  DT2: 1,
  DT3: 0.5,
  TL: 0.5,
};

/**
 * Normalize Vietnamese numeric input (supports comma decimal, unicode minus, and a/b fractions).
 */
export function parseNumericInput(raw: string): number | null {
  if (typeof raw !== 'string') return null;
  const cleaned = raw
    .trim()
    .replace(/\u2212/g, '-')
    .replace(/,/g, '.')
    .replace(/\s+/g, '');

  if (!cleaned) return null;

  if (cleaned.includes('/')) {
    const parts = cleaned.split('/');
    if (parts.length !== 2) return null;
    const [numStr, denStr] = parts;
    if (!/^[+-]?(\d+(\.\d*)?|\.\d+)$/.test(numStr)) return null;
    if (!/^[+-]?(\d+(\.\d*)?|\.\d+)$/.test(denStr)) return null;
    const num = Number(numStr);
    const den = Number(denStr);
    if (!Number.isFinite(num) || !Number.isFinite(den) || den === 0) return null;
    const val = num / den;
    return Number.isFinite(val) ? val : null;
  }

  if (!/^[+-]?(\d+(\.\d*)?|\.\d+)$/.test(cleaned)) return null;
  const val = Number(cleaned);
  return Number.isFinite(val) ? val : null;
}

export function isDT3AnswerCorrect(userInput: string, target: number | undefined): boolean {
  if (typeof target !== 'number' || !Number.isFinite(target)) return false;
  const parsed = parseNumericInput(userInput);
  if (parsed === null) return false;
  return Math.abs(parsed - target) <= 0.001;
}

export function formatScoreVi(score: number): string {
  const rounded = Math.round(score * 100) / 100;
  return rounded.toString().replace('.', ',');
}

export function formatPercentVi(ratio: number): string {
  return `${Math.round(ratio * 100)}%`;
}

export function formatNumberVi(n: number | undefined): string {
  if (typeof n !== 'number' || !Number.isFinite(n)) return '';
  return String(n).replace('.', ',');
}

export function gradeItem(
  item: LessonItem,
  answer: ExamAttemptItemAnswer | undefined
): {
  score: number;
  maxPoints: number;
  correct: boolean;
  statementResults?: boolean[];
  answered: boolean;
} {
  const maxPoints = TYPE_MAX_POINTS[item.type];

  if (item.type === 'DT1') {
    const selected = answer?.dt1;
    const answered = typeof selected === 'number' && selected >= 0 && selected <= 3;
    const correct = answered && selected === item.answer;
    return {
      score: correct ? maxPoints : 0,
      maxPoints,
      correct,
      answered,
    };
  }

  if (item.type === 'DT2') {
    const picks = answer?.dt2 ?? [null, null, null, null];
    const correctAnswers = item.answers ?? [];
    const results: boolean[] = [];
    let score = 0;
    let answeredAny = false;
    for (let i = 0; i < 4; i++) {
      const pick = picks[i];
      if (pick === true || pick === false) answeredAny = true;
      const isOk = (pick === true || pick === false) && pick === correctAnswers[i];
      results.push(isOk);
      if (isOk) score += 0.25;
    }
    return {
      score,
      maxPoints,
      correct: score === maxPoints,
      statementResults: results,
      answered: answeredAny,
    };
  }

  if (item.type === 'DT3') {
    const raw = (answer?.dt3 ?? '').trim();
    const answered = raw.length > 0;
    const correct = answered && isDT3AnswerCorrect(raw, item.answer);
    return {
      score: correct ? maxPoints : 0,
      maxPoints,
      correct,
      answered,
    };
  }

  // TL: self-graded 0 / 0.25 / 0.5
  const selfScore = answer?.tlSelfScore;
  const graded = selfScore === 0 || selfScore === 0.25 || selfScore === 0.5;
  return {
    score: graded ? selfScore : 0,
    maxPoints,
    correct: graded && selfScore === 0.5,
    answered: graded,
  };
}

export function isItemAnsweredInExam(item: LessonItem, ans: ExamAttemptItemAnswer | undefined): boolean {
  if (!ans) return false;
  if (item.type === 'DT1') return typeof ans.dt1 === 'number';
  if (item.type === 'DT2') return Array.isArray(ans.dt2) && ans.dt2.some((v) => v === true || v === false);
  if (item.type === 'DT3') return typeof ans.dt3 === 'string' && ans.dt3.trim().length > 0;
  // TL is written on paper
  return ans.tlSelfScore === 0 || ans.tlSelfScore === 0.25 || ans.tlSelfScore === 0.5;
}

export function generateMixedExamItemIds(): string[] {
  const slots = getBlueprintSlots();
  const used = new Set<string>();
  const picked: string[] = [];

  for (const slot of slots) {
    const validPool = (slot.pool ?? []).filter((id) => itemById.has(id));
    if (validPool.length === 0) continue;

    const unused = validPool.filter((id) => !used.has(id));
    const source = unused.length > 0 ? unused : validPool;
    const chosen = source[Math.floor(Math.random() * source.length)];
    used.add(chosen);
    picked.push(chosen);
  }

  return picked;
}

export function buildExamAttempt(
  examKey: string,
  title: string,
  itemIds: string[],
  answers: Record<string, ExamAttemptItemAnswer>,
  durationSecondsUsed: number
): ExamAttempt {
  let autoScore = 0;
  let tlScore = 0;
  let tlGradedCount = 0;
  let tlTotalCount = 0;

  for (const id of itemIds) {
    const item = itemById.get(id);
    if (!item) continue;
    const ans = answers[id];
    const graded = gradeItem(item, ans);
    if (item.type === 'TL') {
      tlTotalCount++;
      if (ans?.tlSelfScore === 0 || ans?.tlSelfScore === 0.25 || ans?.tlSelfScore === 0.5) {
        tlGradedCount++;
        tlScore += ans.tlSelfScore;
      }
    } else {
      autoScore += graded.score;
    }
  }

  autoScore = Math.round(autoScore * 100) / 100;
  tlScore = Math.round(tlScore * 100) / 100;

  return {
    id: `exam-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    examKey,
    title,
    itemIds,
    answers,
    autoScore,
    tlScore,
    tlGradedCount,
    tlTotalCount,
    totalScore: Math.round((autoScore + tlScore) * 100) / 100,
    durationSecondsUsed: Math.max(0, Math.round(durationSecondsUsed)),
    submittedAt: Date.now(),
  };
}

export function recomputeExamAttemptTotals(attempt: ExamAttempt): ExamAttempt {
  return {
    ...buildExamAttempt(
      attempt.examKey,
      attempt.title,
      attempt.itemIds,
      attempt.answers,
      attempt.durationSecondsUsed
    ),
    id: attempt.id,
    submittedAt: attempt.submittedAt,
  };
}

export interface ContentStat {
  contentId: number;
  attemptedCount: number; // question or statement units graded
  correctCount: number;
  earnedPoints: number;
  maxPoints: number;
  accuracy: number | null; // 0..1 or null if not attempted
  itemsAttempted: number; // distinct items practiced
  totalItemsAvailable: number;
  blueprintCount: number;
}

export interface LevelStat {
  level: DifficultyLevel;
  attemptedCount: number;
  correctCount: number;
  earnedPoints: number;
  maxPoints: number;
  accuracy: number | null;
}

export function computeAnalytics(progress: ProgressState): {
  contentStats: Map<number, ContentStat>;
  levelStats: Record<DifficultyLevel, LevelStat>;
  totalPracticedItems: number;
  totalWrongItems: PracticeRecord[];
  weakestContentIds: { contentId: number; reason: string; stat: ContentStat }[];
} {
  const contentStats = new Map<number, ContentStat>();
  const blueprintCounts = new Map<number, number>();
  for (const slot of data.blueprint) {
    if (slot.contentId != null) {
      blueprintCounts.set(slot.contentId, (blueprintCounts.get(slot.contentId) ?? 0) + 1);
    }
  }

  // Count distinct available items per content
  const availSets = new Map<number, Set<string>>();
  for (const item of data.items) {
    if (item.contentId != null) {
      const s = availSets.get(item.contentId) ?? new Set<string>();
      s.add(item.id);
      availSets.set(item.contentId, s);
    }
    if (item.type === 'DT2' && Array.isArray(item.statementMeta)) {
      item.statementMeta.forEach((m) => {
        if (m?.contentId != null) {
          const s = availSets.get(m.contentId) ?? new Set<string>();
          s.add(item.id);
          availSets.set(m.contentId, s);
        }
      });
    }
  }

  for (const c of data.contents) {
    contentStats.set(c.id, {
      contentId: c.id,
      attemptedCount: 0,
      correctCount: 0,
      earnedPoints: 0,
      maxPoints: 0,
      accuracy: null,
      itemsAttempted: 0,
      totalItemsAvailable: availSets.get(c.id)?.size ?? 0,
      blueprintCount: blueprintCounts.get(c.id) ?? 0,
    });
  }

  const levelStats: Record<DifficultyLevel, LevelStat> = {
    B: { level: 'B', attemptedCount: 0, correctCount: 0, earnedPoints: 0, maxPoints: 0, accuracy: null },
    H: { level: 'H', attemptedCount: 0, correctCount: 0, earnedPoints: 0, maxPoints: 0, accuracy: null },
    V: { level: 'V', attemptedCount: 0, correctCount: 0, earnedPoints: 0, maxPoints: 0, accuracy: null },
  };

  const wrongItems: PracticeRecord[] = [];
  const itemCountedForContent = new Map<number, Set<string>>();

  const addContentItemMark = (cid: number, itemId: string) => {
    const s = itemCountedForContent.get(cid) ?? new Set<string>();
    s.add(itemId);
    itemCountedForContent.set(cid, s);
  };

  const records = Object.values(progress.practice);
  for (const rec of records) {
    const item = itemById.get(rec.itemId);
    if (!item) continue;

    if (item.type === 'DT2') {
      const results = rec.statementResults ?? [];
      let anyWrong = false;
      for (let i = 0; i < 4; i++) {
        const meta = item.statementMeta?.[i];
        const cid = meta?.contentId ?? item.contentId;
        const lvl = meta?.level ?? item.level;
        const ok = Boolean(results[i]);
        if (!ok) anyWrong = true;

        if (cid != null) {
          const st = contentStats.get(cid);
          if (st) {
            st.attemptedCount += 1;
            if (ok) st.correctCount += 1;
            st.earnedPoints += ok ? 0.25 : 0;
            st.maxPoints += 0.25;
            addContentItemMark(cid, item.id);
          }
        }
        if (lvl && levelStats[lvl]) {
          levelStats[lvl].attemptedCount += 1;
          if (ok) levelStats[lvl].correctCount += 1;
          levelStats[lvl].earnedPoints += ok ? 0.25 : 0;
          levelStats[lvl].maxPoints += 0.25;
        }
      }
      if (anyWrong) wrongItems.push(rec);
    } else {
      const ok = rec.correct;
      const cid = item.contentId;
      const lvl = item.level;

      if (cid != null) {
        const st = contentStats.get(cid);
        if (st) {
          st.attemptedCount += 1;
          if (ok) st.correctCount += 1;
          st.earnedPoints += rec.lastScore;
          st.maxPoints += rec.maxPoints;
          addContentItemMark(cid, item.id);
        }
      }
      if (lvl && levelStats[lvl]) {
        levelStats[lvl].attemptedCount += 1;
        if (ok) levelStats[lvl].correctCount += 1;
        levelStats[lvl].earnedPoints += rec.lastScore;
        levelStats[lvl].maxPoints += rec.maxPoints;
      }
      if (rec.lastScore < rec.maxPoints) {
        wrongItems.push(rec);
      }
    }
  }

  contentStats.forEach((st, cid) => {
    st.itemsAttempted = itemCountedForContent.get(cid)?.size ?? 0;
    st.accuracy = st.maxPoints > 0 ? st.earnedPoints / st.maxPoints : null;
  });

  (['B', 'H', 'V'] as DifficultyLevel[]).forEach((lvl) => {
    const ls = levelStats[lvl];
    ls.accuracy = ls.maxPoints > 0 ? ls.earnedPoints / ls.maxPoints : null;
  });

  // Sort weakest 3 contents:
  // 1) Attempted contents with accuracy < 100%, lowest accuracy first (then more blueprint weight)
  // 2) Unattempted contents, highest blueprint weight first
  const allStats = Array.from(contentStats.values());
  const weakAttempted = allStats
    .filter((s) => s.accuracy !== null && s.accuracy < 0.999)
    .sort((a, b) => {
      const diff = (a.accuracy ?? 0) - (b.accuracy ?? 0);
      if (Math.abs(diff) > 0.01) return diff;
      return b.blueprintCount - a.blueprintCount;
    });

  const unattempted = allStats
    .filter((s) => s.accuracy === null)
    .sort((a, b) => {
      if (b.blueprintCount !== a.blueprintCount) return b.blueprintCount - a.blueprintCount;
      return a.contentId - b.contentId;
    });

  const chosen: { contentId: number; reason: string; stat: ContentStat }[] = [];
  for (const s of weakAttempted) {
    if (chosen.length >= 3) break;
    chosen.push({
      contentId: s.contentId,
      reason: `Tỉ lệ đúng ${formatPercentVi(s.accuracy ?? 0)}`,
      stat: s,
    });
  }
  for (const s of unattempted) {
    if (chosen.length >= 3) break;
    chosen.push({
      contentId: s.contentId,
      reason: s.blueprintCount > 0 ? 'Chưa làm · Có trong ma trận đề' : 'Chưa luyện tập',
      stat: s,
    });
  }
  // If student got 100% on everything attempted and none unattempted, still show top 3 to reinforce
  if (chosen.length < 3) {
    const mastered = allStats
      .filter((s) => !chosen.some((c) => c.contentId === s.contentId))
      .sort((a, b) => (a.accuracy ?? 1) - (b.accuracy ?? 1) || b.blueprintCount - a.blueprintCount);
    for (const s of mastered) {
      if (chosen.length >= 3) break;
      chosen.push({
        contentId: s.contentId,
        reason: `Ôn giữ vững · ${formatPercentVi(s.accuracy ?? 1)}`,
        stat: s,
      });
    }
  }

  return {
    contentStats,
    levelStats,
    totalPracticedItems: records.length,
    totalWrongItems: wrongItems.sort((a, b) => b.updatedAt - a.updatedAt),
    weakestContentIds: chosen,
  };
}

/**
 * Strip Vietnamese diacritics for forgiving formula search.
 */
export function normalizeSearchText(str: string): string {
  return (str ?? '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'd');
}

export function formatTimeClock(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(totalSeconds));
  const hrs = Math.floor(s / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const secs = s % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  if (hrs > 0) return `${hrs}:${pad(mins)}:${pad(secs)}`;
  return `${pad(mins)}:${pad(secs)}`;
}
