import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Eye,
  Lightbulb,
  ListChecks,
  PenLine,
} from 'lucide-react';
import {
  contentById,
  data,
  examplesByContent,
  getPracticeItemsForContent,
} from '../lib/data';
import type {
  DifficultyLevel,
  ExamAttemptItemAnswer,
  LessonItem,
  ProgressState,
  QuestionType,
} from '../types/lesson';
import { LEVEL_LABELS } from '../types/lesson';
import { MathContent } from '../components/MathContent';
import { QuestionCard } from '../components/QuestionCard';

type StudySection = 'theory' | 'methods' | 'examples' | 'practice';

interface StudyViewProps {
  selectedContentId: number;
  onSelectContent: (id: number) => void;
  progress: ProgressState;
  onRecordPractice: (item: LessonItem, answer: ExamAttemptItemAnswer) => void;
}

export const StudyView: React.FC<StudyViewProps> = ({
  selectedContentId,
  onSelectContent,
  progress,
  onRecordPractice,
}) => {
  const [section, setSection] = useState<StudySection>('theory');
  const [typeFilter, setTypeFilter] = useState<'ALL' | QuestionType>('ALL');
  const [levelFilter, setLevelFilter] = useState<'ALL' | DifficultyLevel>('ALL');
  const [questionIdx, setQuestionIdx] = useState(0);
  const [draftAnswers, setDraftAnswers] = useState<Record<string, ExamAttemptItemAnswer>>({});
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});
  const [revealedSteps, setRevealedSteps] = useState<Record<number, number>>({});

  const content = useMemo(() => {
    return contentById.get(selectedContentId) ?? data.contents[0] ?? null;
  }, [selectedContentId]);

  useEffect(() => {
    setQuestionIdx(0);
    setTypeFilter('ALL');
    setLevelFilter('ALL');
    setRevealedSteps({});
  }, [content?.id]);

  useEffect(() => {
    setQuestionIdx(0);
  }, [typeFilter, levelFilter]);

  const examples = useMemo(
    () => (content ? examplesByContent.get(content.id) ?? [] : []),
    [content]
  );

  const allItems = useMemo(
    () => (content ? getPracticeItemsForContent(content.id) : []),
    [content]
  );

  const filteredItems = useMemo(() => {
    return allItems.filter((item) => {
      if (typeFilter !== 'ALL' && item.type !== typeFilter) return false;
      if (levelFilter !== 'ALL') {
        if (item.type === 'DT2' && Array.isArray(item.statementMeta) && content) {
          const matchesMeta = item.statementMeta.some(
            (m) => m?.contentId === content.id && m?.level === levelFilter
          );
          if (item.level !== levelFilter && !matchesMeta) return false;
        } else if (item.level !== levelFilter) {
          return false;
        }
      }
      return true;
    });
  }, [allItems, typeFilter, levelFilter, content]);

  const currentItem = filteredItems[questionIdx] ?? null;

  const contentIndex = data.contents.findIndex((c) => c.id === content?.id);
  const prevContent = contentIndex > 0 ? data.contents[contentIndex - 1] : null;
  const nextContent =
    contentIndex >= 0 && contentIndex < data.contents.length - 1
      ? data.contents[contentIndex + 1]
      : null;

  if (!content) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
        <BookOpen className="mx-auto h-10 w-10 text-slate-400" />
        <h2 className="mt-3 text-lg font-semibold text-slate-900">
          Chưa có nội dung ôn tập
        </h2>
        <p className="mt-1.5 text-sm text-slate-600">
          Hãy bổ sung dữ liệu vào <code className="font-mono-num">src/data/lessonData.ts</code>.
        </p>
      </div>
    );
  }

  const tabs: { id: StudySection; label: string; icon: React.ReactNode; count?: number }[] = [
    { id: 'theory', label: 'Kiến thức', icon: <BookOpen className="h-4 w-4" /> },
    {
      id: 'methods',
      label: 'Phương pháp',
      icon: <Lightbulb className="h-4 w-4" />,
      count: content.methods?.length ?? 0,
    },
    {
      id: 'examples',
      label: 'Ví dụ',
      icon: <ListChecks className="h-4 w-4" />,
      count: examples.length,
    },
    {
      id: 'practice',
      label: 'Luyện tập',
      icon: <PenLine className="h-4 w-4" />,
      count: allItems.length,
    },
  ];

  const handlePracticeSubmit = (item: LessonItem, ans: ExamAttemptItemAnswer) => {
    setCheckedIds((prev) => ({ ...prev, [item.id]: true }));
    onRecordPractice(item, ans);
  };

  return (
    <div className="space-y-4">
      {/* Content Selector */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0 flex-1">
            <label htmlFor="topic-select" className="block text-xs font-medium text-slate-500 mb-1">
              Chọn nội dung ôn tập
            </label>
            <select
              id="topic-select"
              value={content.id}
              onChange={(e) => onSelectContent(Number(e.target.value))}
              className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-[15px] font-semibold text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
            >
              {data.chapters.map((ch) => (
                <optgroup key={ch.id} label={ch.title}>
                  {data.contents
                    .filter((c) => c.chapter === ch.id)
                    .map((c) => (
                      <option key={c.id} value={c.id}>
                        {String(c.id).padStart(2, '0')}. {c.title}
                      </option>
                    ))}
                </optgroup>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2 sm:pt-5 shrink-0">
            <button
              type="button"
              disabled={!prevContent}
              onClick={() => prevContent && onSelectContent(prevContent.id)}
              className="inline-flex min-h-[44px] flex-1 sm:flex-none items-center justify-center gap-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 whitespace-nowrap"
            >
              <ChevronLeft className="h-4 w-4" />
              Bài trước
            </button>
            <button
              type="button"
              disabled={!nextContent}
              onClick={() => nextContent && onSelectContent(nextContent.id)}
              className="inline-flex min-h-[44px] flex-1 sm:flex-none items-center justify-center gap-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 whitespace-nowrap"
            >
              Bài sau
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <p className="mt-2.5 text-xs sm:text-[13px] text-slate-600">
          <span className="font-semibold text-slate-800">Trọng tâm đề thi: </span>
          {content.focus}
        </p>

        {/* Section Segmented Control */}
        <div
          className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-1.5 rounded-xl bg-slate-100 p-1"
          role="tablist"
          aria-label="Các phần ôn tập"
        >
          {tabs.map((t) => {
            const active = section === t.id;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSection(t.id)}
                className={`inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg px-2.5 py-2 text-sm font-medium transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-white text-blue-800 shadow-sm font-semibold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {t.icon}
                <span>{t.label}</span>
                {typeof t.count === 'number' && (
                  <span className="text-xs font-mono-num text-slate-400">({t.count})</span>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Section 1: Theory */}
      {section === 'theory' && (
        <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
          <div className="mb-3 flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <h2 className="text-lg font-bold text-slate-900">Kiến thức cần nhớ</h2>
            <button
              type="button"
              onClick={() => setSection('methods')}
              className="text-sm font-semibold text-blue-700 hover:underline whitespace-nowrap"
            >
              Xem phương pháp →
            </button>
          </div>
          {content.theory ? (
            <MathContent content={content.theory} />
          ) : (
            <p className="text-sm text-slate-500">Chưa có nội dung lý thuyết cho chủ đề này.</p>
          )}
        </section>
      )}

      {/* Section 2: Methods */}
      {section === 'methods' && (
        <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
          <div className="mb-3 flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <h2 className="text-lg font-bold text-slate-900">Phương pháp giải</h2>
            <button
              type="button"
              onClick={() => setSection('examples')}
              className="text-sm font-semibold text-blue-700 hover:underline whitespace-nowrap"
            >
              Xem ví dụ →
            </button>
          </div>

          {Array.isArray(content.methods) && content.methods.length > 0 ? (
            <div className="divide-y divide-slate-100">
              {content.methods.map((method, idx) => (
                <div key={idx} className="py-3.5 first:pt-1 last:pb-1">
                  <MathContent content={method} />
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-slate-500">Chưa có phương pháp cho chủ đề này.</p>
          )}
        </section>
      )}

      {/* Section 3: Step-by-step Examples */}
      {section === 'examples' && (
        <section className="space-y-4">
          {examples.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center text-sm text-slate-500">
              Chưa có ví dụ minh họa cho nội dung này.
            </div>
          ) : (
            examples.map((ex, exIdx) => {
              const steps = ex.steps ?? [];
              const shown = revealedSteps[exIdx] ?? 0;
              const allShown = shown >= steps.length;

              return (
                <article
                  key={exIdx}
                  className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6"
                >
                  <p className="text-xs font-semibold text-blue-700">
                    Ví dụ {exIdx + 1} · {steps.length} bước gợi ý
                  </p>
                  <div className="mt-2">
                    <MathContent content={ex.question} />
                  </div>

                  {steps.length > 0 && (
                    <div className="mt-4 space-y-2.5">
                      {steps.slice(0, shown).map((step, sIdx) => (
                        <div
                          key={sIdx}
                          className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3"
                        >
                          <p className="text-xs font-semibold text-slate-500 mb-1">
                            Bước {sIdx + 1}
                          </p>
                          <MathContent content={step} />
                        </div>
                      ))}

                      <div className="flex flex-wrap gap-2 pt-1">
                        {!allShown && (
                          <button
                            type="button"
                            onClick={() =>
                              setRevealedSteps((prev) => ({
                                ...prev,
                                [exIdx]: shown + 1,
                              }))
                            }
                            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800 whitespace-nowrap"
                          >
                            <Eye className="h-4 w-4" />
                            {shown === 0 ? 'Xem bước 1' : `Xem bước ${shown + 1}/${steps.length}`}
                          </button>
                        )}
                        {!allShown && steps.length > 1 && (
                          <button
                            type="button"
                            onClick={() =>
                              setRevealedSteps((prev) => ({
                                ...prev,
                                [exIdx]: steps.length,
                              }))
                            }
                            className="inline-flex min-h-[44px] items-center rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap"
                          >
                            Hiện tất cả
                          </button>
                        )}
                        {shown > 0 && (
                          <button
                            type="button"
                            onClick={() =>
                              setRevealedSteps((prev) => ({
                                ...prev,
                                [exIdx]: 0,
                              }))
                            }
                            className="inline-flex min-h-[44px] items-center rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap"
                          >
                            Ẩn các bước
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </article>
              );
            })
          )}

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setSection('practice')}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 whitespace-nowrap"
            >
              Chuyển sang luyện tập →
            </button>
          </div>
        </section>
      )}

      {/* Section 4: Practice items with filters */}
      {section === 'practice' && (
        <section className="space-y-4">
          {/* Filter controls */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-3">
            <div>
              <p className="text-xs font-medium text-slate-500 mb-1.5">Lọc theo dạng câu</p>
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    ['ALL', 'Tất cả'],
                    ['DT1', 'DT1 · Chọn 1'],
                    ['DT2', 'DT2 · Đúng/Sai'],
                    ['DT3', 'DT3 · Ngắn'],
                    ['TL', 'TL · Tự luận'],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setTypeFilter(key)}
                    className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
                      typeFilter === key
                        ? 'bg-blue-700 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-medium text-slate-500 mb-1.5">Lọc theo mức độ</p>
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    ['ALL', 'Tất cả'],
                    ['B', LEVEL_LABELS.B],
                    ['H', LEVEL_LABELS.H],
                    ['V', LEVEL_LABELS.V],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setLevelFilter(key)}
                    className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
                      levelFilter === key
                        ? 'bg-slate-900 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-slate-100 pt-2.5 text-xs text-slate-500">
              <span className="font-mono-num">
                Tìm thấy {filteredItems.length}/{allItems.length} câu
              </span>
              {(typeFilter !== 'ALL' || levelFilter !== 'ALL') && (
                <button
                  type="button"
                  onClick={() => {
                    setTypeFilter('ALL');
                    setLevelFilter('ALL');
                  }}
                  className="font-semibold text-blue-700 hover:underline"
                >
                  Đặt lại bộ lọc
                </button>
              )}
            </div>
          </div>

          {/* Current question */}
          {filteredItems.length === 0 || !currentItem ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
              <p className="text-sm font-medium text-slate-700">
                Không có câu hỏi nào phù hợp bộ lọc hiện tại.
              </p>
              <button
                type="button"
                onClick={() => {
                  setTypeFilter('ALL');
                  setLevelFilter('ALL');
                }}
                className="mt-3 min-h-[42px] rounded-xl bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800"
              >
                Hiện tất cả câu hỏi
              </button>
            </div>
          ) : (
            <>
              {/* Quick jump horizontal scroller */}
              <div className="scroll-x-clean flex gap-1.5 pb-1">
                {filteredItems.map((it, idx) => {
                  const rec = progress.practice[it.id];
                  const isCurrent = idx === questionIdx;
                  let tone = 'bg-white border-slate-200 text-slate-700';
                  if (isCurrent) {
                    tone = 'bg-blue-700 border-blue-700 text-white';
                  } else if (rec) {
                    tone =
                      rec.lastScore === rec.maxPoints
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                        : rec.lastScore > 0
                        ? 'bg-amber-50 border-amber-300 text-amber-800'
                        : 'bg-rose-50 border-rose-300 text-rose-800';
                  }

                  return (
                    <button
                      key={it.id}
                      type="button"
                      onClick={() => setQuestionIdx(idx)}
                      className={`flex h-10 min-w-[40px] shrink-0 items-center justify-center rounded-lg border px-2 text-xs font-semibold font-mono-num transition-colors ${tone}`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>

              <QuestionCard
                item={currentItem}
                indexLabel={`Câu ${questionIdx + 1}/${filteredItems.length}`}
                mode="practice"
                answer={draftAnswers[currentItem.id]}
                initialChecked={Boolean(checkedIds[currentItem.id])}
                onChangeAnswer={(next) =>
                  setDraftAnswers((prev) => ({ ...prev, [currentItem.id]: next }))
                }
                onPracticeSubmit={handlePracticeSubmit}
                onRetry={() =>
                  setCheckedIds((prev) => ({ ...prev, [currentItem.id]: false }))
                }
              />

              {/* Prev / Next question buttons */}
              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  disabled={questionIdx === 0}
                  onClick={() => setQuestionIdx((i) => Math.max(0, i - 1))}
                  className="inline-flex min-h-[48px] flex-1 sm:flex-none items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 disabled:opacity-40 whitespace-nowrap"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Câu trước
                </button>
                <span className="hidden sm:inline text-xs font-mono-num text-slate-500">
                  Câu {questionIdx + 1} / {filteredItems.length}
                </span>
                <button
                  type="button"
                  disabled={questionIdx >= filteredItems.length - 1}
                  onClick={() =>
                    setQuestionIdx((i) => Math.min(filteredItems.length - 1, i + 1))
                  }
                  className="inline-flex min-h-[48px] flex-1 sm:flex-none items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 disabled:opacity-40 whitespace-nowrap"
                >
                  Câu sau
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </>
          )}
        </section>
      )}
    </div>
  );
};
