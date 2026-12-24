import React, { useMemo } from 'react';
import { ArrowRight, BookOpen, CheckCircle2, Target, TrendingDown } from 'lucide-react';
import { contentsByChapter, contentById, data } from '../lib/data';
import { computeAnalytics, formatPercentVi, formatScoreVi } from '../lib/grading';
import type { ProgressState } from '../types/lesson';

interface RoadmapViewProps {
  progress: ProgressState;
  onStartStudy: (contentId: number) => void;
  onGoExam: () => void;
}

export const RoadmapView: React.FC<RoadmapViewProps> = ({
  progress,
  onStartStudy,
  onGoExam,
}) => {
  const analytics = useMemo(() => computeAnalytics(progress), [progress]);

  const totalItems = data.items.length;
  const practicedCount = analytics.totalPracticedItems;
  const overallTotals = useMemo(() => {
    let earned = 0;
    let max = 0;
    analytics.contentStats.forEach((s) => {
      earned += s.earnedPoints;
      max += s.maxPoints;
    });
    return {
      accuracy: max > 0 ? earned / max : null,
      examCount: progress.examHistory.length,
      bestScore:
        progress.examHistory.length > 0
          ? Math.max(...progress.examHistory.map((e) => e.totalScore))
          : null,
    };
  }, [analytics, progress.examHistory]);

  if (data.chapters.length === 0 || data.contents.length === 0) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
        <BookOpen className="mx-auto h-10 w-10 text-slate-400" />
        <h2 className="mt-3 text-lg font-semibold text-slate-900">
          Chưa có dữ liệu lộ trình ôn tập
        </h2>
        <p className="mt-1.5 text-sm text-slate-600">
          Hãy bổ sung dữ liệu vào tệp <code className="font-mono-num">src/data/lessonData.ts</code> để bắt đầu ôn tập.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Compact Hero / Progress Overview */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-slate-500">
              {data.school ? `${data.school} · ` : ''}
              Thời lượng thi {data.durationMinutes} phút · {data.contents.length} nội dung
            </p>
            <h1 className="mt-1.5 text-2xl sm:text-[26px] font-bold tracking-tight text-slate-950">
              {data.title}
            </h1>
            <p className="mt-1.5 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
              Chọn nội dung theo chương để nắm chắc lý thuyết, xem ví dụ từng bước, luyện câu hỏi phân mức và thi thử đúng cấu trúc đề.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onGoExam}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-1 whitespace-nowrap"
            >
              Vào thi thử ({data.durationMinutes} phút)
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Clean 4-column unboxed stat strip */}
        <div className="mt-5 grid grid-cols-2 gap-4 border-t border-slate-100 pt-4 sm:grid-cols-4">
          <div>
            <p className="text-xs text-slate-500">Câu đã luyện</p>
            <p className="mt-0.5 text-xl font-bold font-mono-num text-slate-900">
              {practicedCount}
              <span className="text-sm font-normal text-slate-400">/{totalItems}</span>
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Tỉ lệ đúng chung</p>
            <p className="mt-0.5 text-xl font-bold font-mono-num text-slate-900">
              {overallTotals.accuracy !== null ? formatPercentVi(overallTotals.accuracy) : '—'}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Đề đã thi</p>
            <p className="mt-0.5 text-xl font-bold font-mono-num text-slate-900">
              {overallTotals.examCount}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Điểm cao nhất</p>
            <p className="mt-0.5 text-xl font-bold font-mono-num text-blue-800">
              {overallTotals.bestScore !== null ? `${formatScoreVi(overallTotals.bestScore)}/10` : '—'}
            </p>
          </div>
        </div>
      </section>

      {/* Top 3 Weakest Contents Suggestions */}
      {analytics.weakestContentIds.length > 0 && (
        <section>
          <div className="mb-3 flex items-center gap-2">
            <TrendingDown className="h-4 w-4 text-amber-700" />
            <h2 className="text-base sm:text-lg font-bold text-slate-900">
              Gợi ý 3 nội dung cần ưu tiên ôn
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            {analytics.weakestContentIds.map(({ contentId, reason, stat }, idx) => {
              const content = contentById.get(contentId);
              if (!content) return null;
              return (
                <div
                  key={contentId}
                  className="flex flex-col justify-between rounded-2xl border border-amber-200/80 bg-amber-50/40 p-4 sm:p-5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-amber-800">
                        Ưu tiên {idx + 1} · Bài {content.id}
                      </span>
                      <span className="text-amber-700 tabular-nums">{reason}</span>
                    </div>
                    <h3 className="mt-1.5 text-[15px] font-semibold text-slate-900 leading-snug">
                      {content.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-600 line-clamp-2">
                      {content.focus}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2">
                    <span className="text-xs text-slate-500 font-mono-num">
                      Đã làm {stat.itemsAttempted}/{stat.totalItemsAvailable} câu
                    </span>
                    <button
                      type="button"
                      onClick={() => onStartStudy(content.id)}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 whitespace-nowrap"
                    >
                      Ôn ngay
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 14 Contents grouped by Chapter */}
      <section className="space-y-5">
        <div className="flex items-center gap-2">
          <Target className="h-4 w-4 text-blue-700" />
          <h2 className="text-base sm:text-lg font-bold text-slate-900">
            Lộ trình theo chủ đề
          </h2>
        </div>

        {data.chapters.map((chapter) => {
          const topics = contentsByChapter.get(chapter.id) ?? [];
          if (topics.length === 0) return null;

          return (
            <div key={chapter.id} className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
              <div className="border-b border-slate-100 bg-slate-50/70 px-4 py-3 sm:px-5">
                <h3 className="text-sm font-bold text-slate-900">{chapter.title}</h3>
              </div>

              <div className="divide-y divide-slate-100">
                {topics.map((topic) => {
                  const st = analytics.contentStats.get(topic.id);
                  const attempted = st?.itemsAttempted ?? 0;
                  const available = st?.totalItemsAvailable ?? 0;
                  const acc = st?.accuracy ?? null;
                  const isGood = acc !== null && acc >= 0.8;
                  const isWeak = acc !== null && acc < 0.5;

                  return (
                    <div
                      key={topic.id}
                      className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5 transition-colors hover:bg-slate-50/60"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                          <span className="font-mono-num text-xs font-semibold text-blue-700">
                            {String(topic.id).padStart(2, '0')}
                          </span>
                          <h4 className="text-[15px] font-semibold text-slate-900 leading-snug">
                            {topic.title}
                          </h4>
                        </div>
                        <p className="mt-1 text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                          <span className="font-medium text-slate-700">Trọng tâm: </span>
                          {topic.focus}
                        </p>

                        {/* Progress line */}
                        <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1.5">
                          <div className="h-1.5 w-28 overflow-hidden rounded-full bg-slate-100">
                            <div
                              className={`h-full rounded-full transition-all ${
                                isGood
                                  ? 'bg-emerald-600'
                                  : isWeak
                                  ? 'bg-rose-500'
                                  : acc !== null
                                  ? 'bg-amber-500'
                                  : 'bg-slate-300'
                              }`}
                              style={{
                                width: `${available > 0 ? Math.min(100, (attempted / available) * 100) : 0}%`,
                              }}
                            />
                          </div>
                          <span className="text-xs font-mono-num text-slate-600">
                            Đã làm {attempted}/{available} câu
                          </span>
                          {acc !== null ? (
                            <span
                              className={`inline-flex items-center gap-1 text-xs font-semibold font-mono-num ${
                                isGood
                                  ? 'text-emerald-700'
                                  : isWeak
                                  ? 'text-rose-700'
                                  : 'text-amber-700'
                              }`}
                            >
                              {isGood && <CheckCircle2 className="h-3.5 w-3.5" />}
                              Đúng {formatPercentVi(acc)}
                            </span>
                          ) : (
                            <span className="text-xs text-slate-400">Chưa có điểm</span>
                          )}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => onStartStudy(topic.id)}
                        className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-xl border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-800 transition-colors hover:bg-blue-700 hover:text-white hover:border-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 whitespace-nowrap"
                      >
                        Ôn ngay
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
};
