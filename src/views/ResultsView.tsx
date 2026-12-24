import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  ClipboardCheck,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import { contentById, data, itemById } from '../lib/data';
import {
  computeAnalytics,
  formatPercentVi,
  formatScoreVi,
  formatTimeClock,
} from '../lib/grading';
import type {
  DifficultyLevel,
  ExamAttempt,
  ExamAttemptItemAnswer,
  LessonItem,
  ProgressState,
} from '../types/lesson';
import { LEVEL_LABELS } from '../types/lesson';
import { QuestionCard } from '../components/QuestionCard';
import { ConfirmDialog } from '../components/ConfirmDialog';

interface ResultsViewProps {
  progress: ProgressState;
  onStartStudy: (contentId: number) => void;
  onReviewExamAttempt: (attempt: ExamAttempt) => void;
  onRecordPractice: (item: LessonItem, ans: ExamAttemptItemAnswer) => void;
  onClearAllProgress: () => void;
}

export const ResultsView: React.FC<ResultsViewProps> = ({
  progress,
  onStartStudy,
  onReviewExamAttempt,
  onRecordPractice,
  onClearAllProgress,
}) => {
  const analytics = useMemo(() => computeAnalytics(progress), [progress]);
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);
  const [retryItemId, setRetryItemId] = useState<string | null>(null);
  const [retryDraft, setRetryDraft] = useState<Record<string, ExamAttemptItemAnswer>>({});
  const [retryChecked, setRetryChecked] = useState<Record<string, boolean>>({});

  const bestScore = useMemo(() => {
    if (progress.examHistory.length === 0) return null;
    return Math.max(...progress.examHistory.map((a) => a.totalScore));
  }, [progress.examHistory]);

  const sortedHistory = useMemo(
    () => [...progress.examHistory].sort((a, b) => b.submittedAt - a.submittedAt),
    [progress.examHistory]
  );

  const retryItem = retryItemId ? itemById.get(retryItemId) ?? null : null;
  const retryCardRef = React.useRef<HTMLDivElement | null>(null);

  return (
    <div className="space-y-5">
      {/* Header & Summary */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-950">Kết quả học tập</h1>
            <p className="mt-1 text-sm text-slate-600">
              Tổng hợp lịch sử thi thử, phân tích theo mức độ và từng nội dung (có tính từng ý câu Đúng/Sai).
            </p>
          </div>
          <button
            type="button"
            onClick={() => setConfirmResetOpen(true)}
            className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2 text-sm font-semibold text-rose-700 hover:bg-rose-100 whitespace-nowrap"
          >
            <Trash2 className="h-4 w-4" />
            Xóa tiến độ
          </button>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-4 border-t border-slate-100 pt-4 sm:grid-cols-4">
          <div>
            <p className="text-xs text-slate-500">Số lần thi thử</p>
            <p className="mt-0.5 text-xl font-bold font-mono-num text-slate-900">
              {progress.examHistory.length}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Điểm thi cao nhất</p>
            <p className="mt-0.5 text-xl font-bold font-mono-num text-blue-800">
              {bestScore !== null ? `${formatScoreVi(bestScore)}/10` : '—'}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Tổng câu đã làm</p>
            <p className="mt-0.5 text-xl font-bold font-mono-num text-slate-900">
              {analytics.totalPracticedItems}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Câu cần làm lại</p>
            <p className="mt-0.5 text-xl font-bold font-mono-num text-rose-700">
              {analytics.totalWrongItems.length}
            </p>
          </div>
        </div>
      </section>

      {/* Exam history */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <div className="border-b border-slate-100 bg-slate-50/70 px-4 py-3 sm:px-5">
          <h2 className="text-sm font-bold text-slate-900">Điểm các lần thi thử</h2>
        </div>

        {sortedHistory.length === 0 ? (
          <div className="p-6 text-center text-sm text-slate-500">
            Em chưa nộp bài thi thử nào. Hãy vào mục <strong>Thi thử</strong> để làm đề đầu tiên.
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {sortedHistory.map((attempt) => (
              <div
                key={attempt.id}
                className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5"
              >
                <div className="min-w-0">
                  <p className="text-[15px] font-semibold text-slate-900">{attempt.title}</p>
                  <p className="mt-0.5 text-xs text-slate-500 font-mono-num">
                    {new Date(attempt.submittedAt).toLocaleString('vi-VN')} · Thời gian{' '}
                    {formatTimeClock(attempt.durationSecondsUsed)}
                  </p>
                  <p className="mt-1 text-xs text-slate-600 font-mono-num">
                    Tự động: {formatScoreVi(attempt.autoScore)}/7 · Tự luận:{' '}
                    {formatScoreVi(attempt.tlScore)}/3 (đã chấm {attempt.tlGradedCount}/
                    {attempt.tlTotalCount})
                  </p>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
                  <p className="text-2xl font-bold font-mono-num text-blue-800">
                    {formatScoreVi(attempt.totalScore)}
                    <span className="text-sm font-medium text-slate-400">/10</span>
                  </p>
                  <button
                    type="button"
                    onClick={() => onReviewExamAttempt(attempt)}
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs sm:text-sm font-semibold text-slate-800 hover:bg-slate-50 whitespace-nowrap"
                  >
                    <ClipboardCheck className="h-4 w-4 text-blue-700" />
                    {attempt.tlGradedCount < attempt.tlTotalCount ? 'Chấm TL' : 'Xem lại'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Level Breakdown */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <h2 className="text-base font-bold text-slate-900">Phân tích theo mức độ</h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {(['B', 'H', 'V'] as DifficultyLevel[]).map((lvl) => {
            const st = analytics.levelStats[lvl];
            const acc = st.accuracy;
            const barColor =
              acc === null
                ? 'bg-slate-200'
                : acc >= 0.8
                ? 'bg-emerald-600'
                : acc >= 0.5
                ? 'bg-amber-500'
                : 'bg-rose-500';
            return (
              <div key={lvl} className="rounded-xl border border-slate-200 bg-slate-50/50 p-4">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-sm font-bold text-slate-900">{LEVEL_LABELS[lvl]}</span>
                  <span className="text-lg font-bold font-mono-num text-slate-900">
                    {acc !== null ? formatPercentVi(acc) : '—'}
                  </span>
                </div>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200/70">
                  <div
                    className={`h-full rounded-full ${barColor}`}
                    style={{ width: `${acc !== null ? Math.round(acc * 100) : 0}%` }}
                  />
                </div>
                <p className="mt-2 text-xs font-mono-num text-slate-600">
                  {st.attemptedCount > 0
                    ? `${formatScoreVi(st.earnedPoints)} / ${formatScoreVi(st.maxPoints)} điểm (${st.attemptedCount} lượt)`
                    : 'Chưa có dữ liệu'}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Per-content Breakdown */}
      {data.contents.length > 0 && (
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <div className="border-b border-slate-100 bg-slate-50/70 px-4 py-3 sm:px-5">
            <h2 className="text-sm font-bold text-slate-900">Phân tích theo 14 nội dung</h2>
          </div>

          <div className="divide-y divide-slate-100">
            {data.contents.map((c) => {
              const st = analytics.contentStats.get(c.id);
              const acc = st?.accuracy ?? null;
              const toneText =
                acc === null
                  ? 'text-slate-400'
                  : acc >= 0.8
                  ? 'text-emerald-700'
                  : acc >= 0.5
                  ? 'text-amber-700'
                  : 'text-rose-700';
              const toneBar =
                acc === null
                  ? 'bg-slate-200'
                  : acc >= 0.8
                  ? 'bg-emerald-600'
                  : acc >= 0.5
                  ? 'bg-amber-500'
                  : 'bg-rose-500';

              return (
                <div
                  key={c.id}
                  className="flex flex-col gap-2.5 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-5"
                >
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-slate-900 truncate">
                      <span className="font-mono-num text-blue-700 mr-1.5">
                        {String(c.id).padStart(2, '0')}.
                      </span>
                      {c.title}
                    </p>
                    <div className="mt-1.5 flex items-center gap-3">
                      <div className="h-1.5 flex-1 max-w-[180px] overflow-hidden rounded-full bg-slate-100">
                        <div
                          className={`h-full rounded-full ${toneBar}`}
                          style={{ width: `${acc !== null ? Math.round(acc * 100) : 0}%` }}
                        />
                      </div>
                      <span className={`text-xs font-bold font-mono-num ${toneText}`}>
                        {acc !== null ? formatPercentVi(acc) : 'Chưa làm'}
                      </span>
                      {st && st.maxPoints > 0 && (
                        <span className="text-xs font-mono-num text-slate-500">
                          {formatScoreVi(st.earnedPoints)}/{formatScoreVi(st.maxPoints)}đ
                        </span>
                      )}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onStartStudy(c.id)}
                    className="inline-flex min-h-[38px] shrink-0 items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-50 whitespace-nowrap self-start sm:self-center"
                  >
                    Ôn lại
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Wrong items list for direct retry */}
      <section className="space-y-3">
        <h2 className="text-base font-bold text-slate-900">
          Danh sách câu sai để làm lại ({analytics.totalWrongItems.length})
        </h2>

        {retryItem && (
          <div ref={retryCardRef} className="space-y-2 scroll-mt-4">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold text-blue-700">
                Đang làm lại câu {retryItem.id}
              </p>
              <button
                type="button"
                onClick={() => setRetryItemId(null)}
                className="text-xs font-medium text-slate-600 hover:text-slate-900"
              >
                Đóng khung làm lại
              </button>
            </div>
            <QuestionCard
              item={retryItem}
              indexLabel={`Câu ${retryItem.id}`}
              mode="practice"
              answer={retryDraft[retryItem.id]}
              initialChecked={Boolean(retryChecked[retryItem.id])}
              onChangeAnswer={(next) =>
                setRetryDraft((prev) => ({ ...prev, [retryItem.id]: next }))
              }
              onPracticeSubmit={(it, ans) => {
                setRetryChecked((prev) => ({ ...prev, [it.id]: true }));
                onRecordPractice(it, ans);
              }}
              onRetry={() =>
                setRetryChecked((prev) => ({ ...prev, [retryItem.id]: false }))
              }
            />
          </div>
        )}

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
          {analytics.totalWrongItems.length === 0 ? (
            <div className="p-6 text-center text-sm text-slate-500">
              Tuyệt vời! Hiện chưa có câu sai nào cần làm lại.
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {analytics.totalWrongItems.map((rec) => {
                const it = itemById.get(rec.itemId);
                if (!it) return null;
                const topic = it.contentId ? contentById.get(it.contentId) : null;
                return (
                  <div
                    key={rec.itemId}
                    className="flex flex-col gap-2.5 p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-slate-900">
                        Mã {it.id} · {it.type}
                        {it.level ? ` · ${LEVEL_LABELS[it.level]}` : ''}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500 truncate">
                        {topic ? topic.title : 'Câu tổng hợp nhiều nội dung'} · Lần gần nhất:{' '}
                        <span className="font-mono-num text-rose-700 font-medium">
                          {formatScoreVi(rec.lastScore)}/{formatScoreVi(rec.maxPoints)} điểm
                        </span>
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setRetryItemId(it.id);
                        setRetryDraft((prev) => ({ ...prev, [it.id]: {} }));
                        setRetryChecked((prev) => ({ ...prev, [it.id]: false }));
                        window.setTimeout(() => {
                          retryCardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        }, 40);
                      }}
                      className="inline-flex min-h-[40px] shrink-0 items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800 whitespace-nowrap"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Làm lại
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <ConfirmDialog
        open={confirmResetOpen}
        title="Xóa toàn bộ tiến độ?"
        description="Hành động này sẽ xóa hết lịch sử làm câu hỏi, kết quả các lần thi thử và đề thi đang làm dở trên trình duyệt này. Không thể hoàn tác."
        confirmLabel="Xóa tiến độ"
        cancelLabel="Giữ lại"
        danger
        onConfirm={() => {
          onClearAllProgress();
          setRetryItemId(null);
          setConfirmResetOpen(false);
        }}
        onCancel={() => setConfirmResetOpen(false)}
      />
    </div>
  );
};
