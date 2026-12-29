import React, { useCallback, useEffect, useState } from 'react';
import {
  BarChart3,
  BookOpen,
  ClipboardList,
  Compass,
  Sigma,
} from 'lucide-react';
import { data, itemById } from './lib/data';
import { gradeItem, recomputeExamAttemptTotals } from './lib/grading';
import { clearProgress, loadProgress, saveProgress } from './lib/storage';
import type {
  ActiveExamSession,
  ExamAttempt,
  ExamAttemptItemAnswer,
  LessonItem,
  PracticeRecord,
  ProgressState,
  TabId,
} from './types/lesson';
import { RoadmapView } from './views/RoadmapView';
import { StudyView } from './views/StudyView';
import { ExamView } from './views/ExamView';
import { FormulasView } from './views/FormulasView';
import { ResultsView } from './views/ResultsView';

const NAV_ITEMS: { id: TabId; label: string; icon: React.ReactNode }[] = [
  { id: 'roadmap', label: 'Lộ trình', icon: <Compass className="h-5 w-5" /> },
  { id: 'study', label: 'Ôn tập', icon: <BookOpen className="h-5 w-5" /> },
  { id: 'exam', label: 'Thi thử', icon: <ClipboardList className="h-5 w-5" /> },
  { id: 'formulas', label: 'Công thức', icon: <Sigma className="h-5 w-5" /> },
  { id: 'results', label: 'Kết quả', icon: <BarChart3 className="h-5 w-5" /> },
];

function createPracticeRecord(
  existing: PracticeRecord | undefined,
  item: LessonItem,
  answer: ExamAttemptItemAnswer
): PracticeRecord {
  const graded = gradeItem(item, answer);
  return {
    itemId: item.id,
    type: item.type,
    attempts: (existing?.attempts ?? 0) + 1,
    lastAnswer:
      item.type === 'DT1'
        ? answer.dt1 ?? null
        : item.type === 'DT2'
        ? answer.dt2 ?? [null, null, null, null]
        : item.type === 'DT3'
        ? answer.dt3 ?? ''
        : answer.tlSelfScore ?? null,
    lastScore: graded.score,
    maxPoints: graded.maxPoints,
    correct: graded.correct,
    statementResults: graded.statementResults,
    selfScore: answer.tlSelfScore === 0 || answer.tlSelfScore === 0.25 || answer.tlSelfScore === 0.5 ? answer.tlSelfScore : undefined,
    updatedAt: Date.now(),
  };
}

export default function App() {
  const [progress, setProgress] = useState<ProgressState>(() => loadProgress());
  const [activeTab, setActiveTab] = useState<TabId>('roadmap');
  const [selectedContentId, setSelectedContentId] = useState<number>(
    data.contents[0]?.id ?? 1
  );
  const [reviewAttemptId, setReviewAttemptId] = useState<string | null>(null);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const switchTab = useCallback((tab: TabId) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleStartStudy = useCallback((contentId: number) => {
    setSelectedContentId(contentId);
    setActiveTab('study');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleRecordPractice = useCallback(
    (item: LessonItem, answer: ExamAttemptItemAnswer) => {
      setProgress((prev) => {
        const nextRec = createPracticeRecord(prev.practice[item.id], item, answer);
        return {
          ...prev,
          practice: {
            ...prev.practice,
            [item.id]: nextRec,
          },
        };
      });
    },
    []
  );

  const handleUpdateActiveExam = useCallback((session: ActiveExamSession | null) => {
    setProgress((prev) => ({
      ...prev,
      activeExam: session,
    }));
  }, []);

  const handleSubmitExam = useCallback((attempt: ExamAttempt) => {
    setProgress((prev) => {
      const nextPractice = { ...prev.practice };
      for (const itemId of attempt.itemIds) {
        const item = itemById.get(itemId);
        if (!item) continue;
        // Skip ungraded TL items on submit; they will be recorded when self-graded
        const ans = attempt.answers[itemId] ?? {};
        if (
          item.type === 'TL' &&
          ans.tlSelfScore !== 0 &&
          ans.tlSelfScore !== 0.25 &&
          ans.tlSelfScore !== 0.5
        ) {
          continue;
        }
        nextPractice[itemId] = createPracticeRecord(nextPractice[itemId], item, ans);
      }

      return {
        ...prev,
        activeExam: null,
        practice: nextPractice,
        examHistory: [attempt, ...prev.examHistory],
      };
    });
    setReviewAttemptId(attempt.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleUpdateAttemptTLScore = useCallback(
    (attemptId: string, itemId: string, score: 0 | 0.25 | 0.5) => {
      setProgress((prev) => {
        const nextHistory = prev.examHistory.map((att) => {
          if (att.id !== attemptId) return att;
          const nextAnswers = {
            ...att.answers,
            [itemId]: { ...att.answers[itemId], tlSelfScore: score },
          };
          return recomputeExamAttemptTotals({ ...att, answers: nextAnswers });
        });

        const item = itemById.get(itemId);
        const nextPractice = { ...prev.practice };
        if (item) {
          nextPractice[itemId] = createPracticeRecord(nextPractice[itemId], item, {
            tlSelfScore: score,
          });
        }

        return {
          ...prev,
          examHistory: nextHistory,
          practice: nextPractice,
        };
      });
    },
    []
  );

  const handleReviewExamAttempt = useCallback((attempt: ExamAttempt) => {
    setReviewAttemptId(attempt.id);
    setActiveTab('exam');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleClearAllProgress = useCallback(() => {
    const empty = clearProgress();
    setProgress(empty);
    setReviewAttemptId(null);
  }, []);

  const activeReviewAttempt = reviewAttemptId
    ? progress.examHistory.find((a) => a.id === reviewAttemptId) ?? null
    : null;

  return (
    <div className="min-h-screen bg-[#f4f6f9] text-slate-900 flex flex-col print:hidden">
      {/* Clean Top Bar (3 zones: wordmark, 5 desktop links, 1 primary action) */}
      <header className="border-b border-slate-200 bg-white md:sticky md:top-0 md:z-30">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6">
          <button
            type="button"
            onClick={() => switchTab('roadmap')}
            className="text-[17px] font-bold tracking-tight text-slate-950 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
          >
            Ôn Toán 11 · CK1
          </button>

          <nav
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
            aria-label="Điều hướng chính"
          >
            {NAV_ITEMS.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => switchTab(item.id)}
                  className={`relative py-4 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded ${
                    active ? 'font-semibold text-blue-800' : 'hover:text-slate-950'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full bg-blue-700" />
                  )}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => {
                if (!progress.activeExam) setReviewAttemptId(null);
                switchTab('exam');
              }}
              className="min-h-[38px] rounded-lg bg-blue-700 px-4 py-1.5 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-blue-800 whitespace-nowrap shrink-0"
            >
              {progress.activeExam ? 'Tiếp tục thi' : 'Thi thử ngay'}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 pt-4 sm:px-6 sm:pt-6 pb-nav-space">
        {activeTab === 'roadmap' && (
          <RoadmapView
            progress={progress}
            onStartStudy={handleStartStudy}
            onGoExam={() => switchTab('exam')}
          />
        )}

        {activeTab === 'study' && (
          <StudyView
            selectedContentId={selectedContentId}
            onSelectContent={setSelectedContentId}
            progress={progress}
            onRecordPractice={handleRecordPractice}
          />
        )}

        {activeTab === 'exam' && (
          <ExamView
            activeExam={progress.activeExam}
            onUpdateActiveExam={handleUpdateActiveExam}
            onSubmitExam={handleSubmitExam}
            onUpdateAttemptTLScore={handleUpdateAttemptTLScore}
            reviewAttempt={activeReviewAttempt}
            onSetReviewAttempt={(att) => setReviewAttemptId(att?.id ?? null)}
            onGoResults={() => switchTab('results')}
          />
        )}

        {activeTab === 'formulas' && <FormulasView />}

        {activeTab === 'results' && (
          <ResultsView
            progress={progress}
            onStartStudy={handleStartStudy}
            onReviewExamAttempt={handleReviewExamAttempt}
            onRecordPractice={handleRecordPractice}
            onClearAllProgress={handleClearAllProgress}
          />
        )}
      </main>

      {/* Bottom 5-Tab Navigation Bar for Mobile */}
      <nav
        className="fixed bottom-0 left-0 right-0 z-40 border-t border-slate-200 bg-white/95 backdrop-blur-md pb-safe md:hidden"
        aria-label="Thanh điều hướng dưới"
      >
        <div className="grid grid-cols-5">
          {NAV_ITEMS.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => switchTab(item.id)}
                className={`flex min-h-[58px] flex-col items-center justify-center gap-0.5 px-1 py-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-600 ${
                  active ? 'text-blue-800' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                {item.icon}
                <span className={`text-[11px] leading-tight whitespace-nowrap ${active ? 'font-bold' : 'font-medium'}`}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
