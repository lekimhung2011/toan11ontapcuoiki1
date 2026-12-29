import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  FileText,
  Grid2x2,
  Printer,
  Shuffle,
  X,
} from 'lucide-react';
import { data, itemById } from '../lib/data';
import {
  buildExamAttempt,
  formatScoreVi,
  formatTimeClock,
  generateMixedExamItemIds,
  gradeItem,
  isItemAnsweredInExam,
} from '../lib/grading';
import type {
  ActiveExamSession,
  ExamAttempt,
  ExamAttemptItemAnswer,
  LessonItem,
} from '../types/lesson';
import { QuestionCard } from '../components/QuestionCard';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { PrintableExam } from '../components/PrintableExam';

interface ExamViewProps {
  activeExam: ActiveExamSession | null;
  onUpdateActiveExam: (session: ActiveExamSession | null) => void;
  onSubmitExam: (attempt: ExamAttempt) => void;
  onUpdateAttemptTLScore: (attemptId: string, itemId: string, score: 0 | 0.25 | 0.5) => void;
  reviewAttempt: ExamAttempt | null;
  onSetReviewAttempt: (attempt: ExamAttempt | null) => void;
  onGoResults: () => void;
}

export const ExamView: React.FC<ExamViewProps> = ({
  activeExam,
  onUpdateActiveExam,
  onSubmitExam,
  onUpdateAttemptTLScore,
  reviewAttempt,
  onSetReviewAttempt,
  onGoResults,
}) => {
  const [nowMs, setNowMs] = useState(Date.now());
  const [showGrid, setShowGrid] = useState(false);
  const [confirmSubmitOpen, setConfirmSubmitOpen] = useState(false);
  const [confirmCancelOpen, setConfirmCancelOpen] = useState(false);
  const [reviewFilter, setReviewFilter] = useState<'ALL' | 'TL' | 'WRONG'>('ALL');
  const [printTarget, setPrintTarget] = useState<{
    title: string;
    itemIds: string[];
    allowAnswers: boolean;
  } | null>(null);
  const autoSubmittedRef = useRef<string | null>(null);

  const openPrintStandard = (examId: string) => {
    const def = data.exams.find((e) => e.id === examId);
    if (!def) return;
    const validIds = def.items.filter((id) => itemById.has(id));
    if (validIds.length === 0) return;
    setPrintTarget({ title: def.title, itemIds: validIds, allowAnswers: true });
  };

  const openPrintMixed = () => {
    const mixedIds = generateMixedExamItemIds();
    if (mixedIds.length === 0) return;
    setPrintTarget({
      title: 'Đề trộn ngẫu nhiên theo ma trận',
      itemIds: mixedIds,
      allowAnswers: true,
    });
  };

  const printModal = printTarget ? (
    <PrintableExam
      open={Boolean(printTarget)}
      title={printTarget.title}
      itemIds={printTarget.itemIds}
      allowIncludeAnswers={printTarget.allowAnswers}
      onClose={() => setPrintTarget(null)}
    />
  ) : null;

  // Tick timer every second when an exam is running
  useEffect(() => {
    if (!activeExam) return;
    setNowMs(Date.now());
    const id = window.setInterval(() => {
      setNowMs(Date.now());
    }, 1000);
    return () => window.clearInterval(id);
  }, [activeExam]);

  const remainingSeconds = activeExam
    ? Math.max(0, Math.ceil((activeExam.endsAt - nowMs) / 1000))
    : 0;

  const finalizeExam = (session: ActiveExamSession) => {
    const usedSec = Math.min(
      data.durationMinutes * 60,
      Math.max(1, Math.round((Date.now() - session.startedAt) / 1000))
    );
    const attempt = buildExamAttempt(
      session.examKey,
      session.title,
      session.itemIds,
      session.answers,
      usedSec
    );
    onUpdateActiveExam(null);
    onSubmitExam(attempt);
    onSetReviewAttempt(attempt);
    setReviewFilter('ALL');
    setShowGrid(false);
    setConfirmSubmitOpen(false);
  };

  // Auto-submit when timer hits zero
  useEffect(() => {
    if (!activeExam) return;
    const key = `${activeExam.startedAt}`;
    if (remainingSeconds <= 0 && autoSubmittedRef.current !== key) {
      autoSubmittedRef.current = key;
      finalizeExam(activeExam);
    }
  }, [remainingSeconds, activeExam]);

  const startStandardExam = (examId: string) => {
    const def = data.exams.find((e) => e.id === examId);
    if (!def) return;
    const validIds = def.items.filter((id) => itemById.has(id));
    if (validIds.length === 0) return;
    const startedAt = Date.now();
    onSetReviewAttempt(null);
    onUpdateActiveExam({
      examKey: def.id,
      title: def.title,
      itemIds: validIds,
      answers: {},
      startedAt,
      endsAt: startedAt + data.durationMinutes * 60 * 1000,
      currentIndex: 0,
    });
    setShowGrid(false);
  };

  const startMixedExam = () => {
    const mixedIds = generateMixedExamItemIds();
    if (mixedIds.length === 0) return;
    const startedAt = Date.now();
    onSetReviewAttempt(null);
    onUpdateActiveExam({
      examKey: 'MIX',
      title: 'Đề trộn ngẫu nhiên theo ma trận',
      itemIds: mixedIds,
      answers: {},
      startedAt,
      endsAt: startedAt + data.durationMinutes * 60 * 1000,
      currentIndex: 0,
    });
    setShowGrid(false);
  };

  const answeredStats = useMemo(() => {
    if (!activeExam) return { answered: 0, total: 0, nonTlTotal: 0, nonTlAnswered: 0 };
    let answered = 0;
    let nonTlTotal = 0;
    let nonTlAnswered = 0;
    for (const id of activeExam.itemIds) {
      const it = itemById.get(id);
      if (!it) continue;
      const done = isItemAnsweredInExam(it, activeExam.answers[id]);
      if (done) answered++;
      if (it.type !== 'TL') {
        nonTlTotal++;
        if (done) nonTlAnswered++;
      }
    }
    return { answered, total: activeExam.itemIds.length, nonTlTotal, nonTlAnswered };
  }, [activeExam]);

  // --- Mode 1: Post-submit Review ---
  if (!activeExam && reviewAttempt) {
    const itemsWithIdx = reviewAttempt.itemIds
      .map((id, idx) => ({ item: itemById.get(id), idx }))
      .filter((x): x is { item: LessonItem; idx: number } => Boolean(x.item));

    const visibleItems = itemsWithIdx.filter(({ item }) => {
      if (reviewFilter === 'TL') return item.type === 'TL';
      if (reviewFilter === 'WRONG') {
        if (item.type === 'TL') {
          const s = reviewAttempt.answers[item.id]?.tlSelfScore;
          return s === 0 || s === 0.25;
        }
        return gradeItem(item, reviewAttempt.answers[item.id]).score < gradeItem(item, reviewAttempt.answers[item.id]).maxPoints;
      }
      return true;
    });

    return (
      <div className="space-y-4">
        <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-xs font-medium text-emerald-700 inline-flex items-center gap-1">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Đã nộp bài · {new Date(reviewAttempt.submittedAt).toLocaleString('vi-VN')}
              </p>
              <h1 className="mt-1 text-xl font-bold text-slate-950">{reviewAttempt.title}</h1>
              <p className="mt-0.5 text-xs text-slate-500 font-mono-num">
                Thời gian làm bài: {formatTimeClock(reviewAttempt.durationSecondsUsed)}
              </p>
            </div>

            <div className="text-left sm:text-right">
              <p className="text-xs text-slate-500">Tổng điểm hiện tại</p>
              <p className="text-3xl font-bold font-mono-num text-blue-800">
                {formatScoreVi(reviewAttempt.totalScore)}
                <span className="text-base font-medium text-slate-400"> / 10</span>
              </p>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 border-t border-slate-100 pt-4 sm:grid-cols-3">
            <div>
              <p className="text-xs text-slate-500">Chấm tự động (DT1, DT2, DT3)</p>
              <p className="mt-0.5 text-lg font-bold font-mono-num text-slate-900">
                {formatScoreVi(reviewAttempt.autoScore)} / 7
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Tự luận (tự chấm)</p>
              <p className="mt-0.5 text-lg font-bold font-mono-num text-slate-900">
                {formatScoreVi(reviewAttempt.tlScore)} / 3
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Tiến độ tự chấm TL</p>
              <p className="mt-0.5 text-lg font-bold font-mono-num text-slate-900">
                {reviewAttempt.tlGradedCount} / {reviewAttempt.tlTotalCount} câu
              </p>
            </div>
          </div>

          {reviewAttempt.tlGradedCount < reviewAttempt.tlTotalCount && (
            <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
              Còn <strong>{reviewAttempt.tlTotalCount - reviewAttempt.tlGradedCount}</strong> câu tự luận chưa tự chấm. Em hãy xem hướng dẫn giải bên dưới và chọn 0 / 0,25 / 0,5 cho từng câu để cập nhật tổng điểm.
            </div>
          )}

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setReviewFilter('ALL')}
              className={`min-h-[40px] rounded-lg px-3.5 py-2 text-sm font-medium whitespace-nowrap ${
                reviewFilter === 'ALL'
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              Tất cả ({itemsWithIdx.length})
            </button>
            <button
              type="button"
              onClick={() => setReviewFilter('TL')}
              className={`min-h-[40px] rounded-lg px-3.5 py-2 text-sm font-medium whitespace-nowrap ${
                reviewFilter === 'TL'
                  ? 'bg-blue-700 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              Tự chấm TL ({reviewAttempt.tlTotalCount})
            </button>
            <button
              type="button"
              onClick={() => setReviewFilter('WRONG')}
              className={`min-h-[40px] rounded-lg px-3.5 py-2 text-sm font-medium whitespace-nowrap ${
                reviewFilter === 'WRONG'
                  ? 'bg-rose-600 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              Câu chưa đúng
            </button>
            <div className="flex-1" />
            <button
              type="button"
              onClick={() =>
                setPrintTarget({
                  title: reviewAttempt.title,
                  itemIds: reviewAttempt.itemIds,
                  allowAnswers: true,
                })
              }
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50 whitespace-nowrap"
            >
              <Printer className="h-4 w-4 text-slate-600 shrink-0" />
              In đề PDF
            </button>
            <button
              type="button"
              onClick={() => onSetReviewAttempt(null)}
              className="min-h-[40px] rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50 whitespace-nowrap"
            >
              Làm đề khác
            </button>
            <button
              type="button"
              onClick={onGoResults}
              className="min-h-[40px] rounded-lg bg-blue-50 border border-blue-200 px-4 py-2 text-sm font-semibold text-blue-800 hover:bg-blue-100 whitespace-nowrap"
            >
              Xem kết quả
            </button>
          </div>
        </section>

        <div className="space-y-4">
          {visibleItems.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600">
              Không có câu hỏi nào trong nhóm lọc này.
            </div>
          ) : (
            visibleItems.map(({ item, idx }) => (
              <QuestionCard
                key={item.id}
                item={item}
                indexLabel={`Câu ${idx + 1}`}
                mode="review"
                answer={reviewAttempt.answers[item.id]}
                onPracticeSubmit={(it, nextAns) => {
                  if (
                    it.type === 'TL' &&
                    (nextAns.tlSelfScore === 0 ||
                      nextAns.tlSelfScore === 0.25 ||
                      nextAns.tlSelfScore === 0.5)
                  ) {
                    onUpdateAttemptTLScore(reviewAttempt.id, it.id, nextAns.tlSelfScore);
                  }
                }}
              />
            ))
          )}
        </div>
        {printModal}
      </div>
    );
  }

  // --- Mode 2: Active Exam ---
  if (activeExam) {
    const currentId = activeExam.itemIds[activeExam.currentIndex];
    const currentItem = itemById.get(currentId);
    const isLowTime = remainingSeconds <= 300; // last 5 min

    const setAnswer = (itemId: string, next: ExamAttemptItemAnswer) => {
      onUpdateActiveExam({
        ...activeExam,
        answers: { ...activeExam.answers, [itemId]: next },
      });
    };

    const goToIndex = (idx: number) => {
      const clamped = Math.max(0, Math.min(activeExam.itemIds.length - 1, idx));
      onUpdateActiveExam({ ...activeExam, currentIndex: clamped });
      setShowGrid(false);
    };

    return (
      <div className="space-y-4">
        {/* Compact exam status bar */}
        <section className="rounded-2xl border border-slate-200 bg-white p-3.5 sm:p-4">
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-slate-900">{activeExam.title}</p>
              <p className="text-xs text-slate-500 font-mono-num">
                Đã trả lời {answeredStats.nonTlAnswered}/{answeredStats.nonTlTotal} câu trắc nghiệm &amp; ngắn
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <span
                className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-sm font-bold font-mono-num ${
                  isLowTime
                    ? 'border-rose-300 bg-rose-50 text-rose-700'
                    : 'border-slate-200 bg-slate-50 text-slate-900'
                }`}
              >
                <Clock className="h-4 w-4 shrink-0" />
                {formatTimeClock(remainingSeconds)}
              </span>

              <button
                type="button"
                onClick={() =>
                  setPrintTarget({
                    title: activeExam.title,
                    itemIds: activeExam.itemIds,
                    allowAnswers: false,
                  })
                }
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap"
                title="In đề ra giấy (ẩn đáp án khi đang thi)"
                aria-label="In đề PDF"
              >
                <Printer className="h-4 w-4 shrink-0" />
                <span className="hidden sm:inline">In đề PDF</span>
              </button>

              <button
                type="button"
                onClick={() => setShowGrid((v) => !v)}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50 lg:hidden whitespace-nowrap"
              >
                <Grid2x2 className="h-4 w-4" />
                Bảng câu
              </button>

              <button
                type="button"
                onClick={() => setConfirmSubmitOpen(true)}
                className="min-h-[40px] rounded-lg bg-blue-700 px-4 py-1.5 text-sm font-semibold text-white hover:bg-blue-800 whitespace-nowrap"
              >
                Nộp bài
              </button>
            </div>
          </div>
        </section>

        {/* Mobile overlay grid */}
        {showGrid && (
          <div className="rounded-2xl border border-slate-200 bg-white p-4 lg:hidden">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900">
                Bảng {activeExam.itemIds.length} câu hỏi
              </h3>
              <button
                type="button"
                onClick={() => setShowGrid(false)}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
                aria-label="Đóng bảng câu"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="grid grid-cols-6 gap-2">
              {activeExam.itemIds.map((id, idx) => {
                const it = itemById.get(id);
                const done = it ? isItemAnsweredInExam(it, activeExam.answers[id]) : false;
                const active = idx === activeExam.currentIndex;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => goToIndex(idx)}
                    className={`flex h-11 items-center justify-center rounded-lg border text-sm font-semibold font-mono-num ${
                      active
                        ? 'border-blue-700 bg-blue-700 text-white'
                        : done
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                        : it?.type === 'TL'
                        ? 'border-amber-200 bg-amber-50/60 text-amber-800'
                        : 'border-slate-200 bg-white text-slate-700'
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500">
              <span>Xanh dương: đang xem</span>
              <span>Xanh lá: đã làm</span>
              <span>Vàng nhạt: tự luận</span>
            </div>
          </div>
        )}

        {/* Main Exam Layout: question + desktop side 24-question grid */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_268px] lg:items-start">
          <div className="space-y-4 min-w-0">
            {currentItem ? (
              <QuestionCard
                item={currentItem}
                indexLabel={`Câu ${activeExam.currentIndex + 1}/${activeExam.itemIds.length}`}
                mode="exam"
                showSupplementaryLabel={false}
                answer={activeExam.answers[currentItem.id]}
                onChangeAnswer={(next) => setAnswer(currentItem.id, next)}
              />
            ) : (
              <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center text-sm text-slate-500">
                Không tải được câu hỏi.
              </div>
            )}

            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                disabled={activeExam.currentIndex === 0}
                onClick={() => goToIndex(activeExam.currentIndex - 1)}
                className="inline-flex min-h-[48px] flex-1 sm:flex-none items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 disabled:opacity-40 whitespace-nowrap"
              >
                <ChevronLeft className="h-4 w-4" />
                Câu trước
              </button>

              {activeExam.currentIndex < activeExam.itemIds.length - 1 ? (
                <button
                  type="button"
                  onClick={() => goToIndex(activeExam.currentIndex + 1)}
                  className="inline-flex min-h-[48px] flex-1 sm:flex-none items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 whitespace-nowrap"
                >
                  Câu sau
                  <ChevronRight className="h-4 w-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmSubmitOpen(true)}
                  className="inline-flex min-h-[48px] flex-1 sm:flex-none items-center justify-center rounded-xl bg-blue-700 px-6 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 whitespace-nowrap"
                >
                  Nộp bài thi
                </button>
              )}
            </div>
          </div>

          {/* Desktop 24-question navigator */}
          <aside className="hidden lg:block sticky top-4 rounded-2xl border border-slate-200 bg-white p-4">
            <h3 className="text-sm font-bold text-slate-900 mb-3">
              Bảng {activeExam.itemIds.length} câu
            </h3>
            <div className="grid grid-cols-4 gap-2">
              {activeExam.itemIds.map((id, idx) => {
                const it = itemById.get(id);
                const done = it ? isItemAnsweredInExam(it, activeExam.answers[id]) : false;
                const active = idx === activeExam.currentIndex;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => goToIndex(idx)}
                    className={`flex h-10 items-center justify-center rounded-lg border text-sm font-semibold font-mono-num transition-colors ${
                      active
                        ? 'border-blue-700 bg-blue-700 text-white'
                        : done
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                        : it?.type === 'TL'
                        ? 'border-amber-200 bg-amber-50/60 text-amber-800 hover:bg-amber-100/70'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
            <div className="mt-3 space-y-1 border-t border-slate-100 pt-3 text-xs text-slate-500">
              <p>Ô xanh dương: câu đang xem</p>
              <p>Ô xanh lá: đã trả lời</p>
              <p>Ô vàng nhạt: tự luận (làm ra giấy)</p>
            </div>
            <button
              type="button"
              onClick={() => setConfirmCancelOpen(true)}
              className="mt-4 min-h-[40px] w-full rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50 hover:text-rose-700"
            >
              Thoát đề này
            </button>
          </aside>
        </div>

        <ConfirmDialog
          open={confirmSubmitOpen}
          title="Xác nhận nộp bài?"
          description={`Em đã trả lời ${answeredStats.nonTlAnswered}/${answeredStats.nonTlTotal} câu trắc nghiệm và trả lời ngắn. Các câu tự luận sẽ được mở lời giải sau khi nộp để em tự chấm 0 / 0,25 / 0,5 điểm.`}
          confirmLabel="Nộp bài ngay"
          cancelLabel="Quay lại làm tiếp"
          onConfirm={() => finalizeExam(activeExam)}
          onCancel={() => setConfirmSubmitOpen(false)}
        />

        <ConfirmDialog
          open={confirmCancelOpen}
          title="Thoát đề thi đang làm?"
          description="Các câu em đã chọn trong lần thi thử này sẽ bị hủy và không được lưu vào lịch sử thi."
          confirmLabel="Thoát đề"
          cancelLabel="Tiếp tục làm"
          danger
          onConfirm={() => {
            onUpdateActiveExam(null);
            setConfirmCancelOpen(false);
          }}
          onCancel={() => setConfirmCancelOpen(false)}
        />
        {printModal}
      </div>
    );
  }

  // --- Mode 3: Choose Exam ---
  const hasExams = data.exams.length > 0;
  const hasBlueprint = data.blueprint.length > 0;

  return (
    <div className="space-y-5">
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <h1 className="text-xl sm:text-2xl font-bold text-slate-950">Thi thử cuối kì 1</h1>
        <p className="mt-1.5 text-sm sm:text-[15px] text-slate-600 leading-relaxed max-w-2xl">
          Mỗi đề gồm {data.blueprint.length || 24} câu đúng cấu trúc thang điểm 10 (12 câu DT1 · 2 câu DT2 · 4 câu DT3 · 6 câu tự luận). Thời gian làm bài {data.durationMinutes} phút. Đáp án và lời giải chỉ hiện sau khi nộp bài.
        </p>

        {/* Scoring breakdown */}
        <div className="mt-4 grid grid-cols-2 gap-3 border-t border-slate-100 pt-4 sm:grid-cols-4 text-xs sm:text-sm">
          <div>
            <p className="font-semibold text-slate-900">12 câu DT1</p>
            <p className="text-slate-500">0,25 đ/câu · 3,0 điểm</p>
          </div>
          <div>
            <p className="font-semibold text-slate-900">2 câu DT2</p>
            <p className="text-slate-500">0,25 đ/ý · 2,0 điểm</p>
          </div>
          <div>
            <p className="font-semibold text-slate-900">4 câu DT3</p>
            <p className="text-slate-500">0,5 đ/câu · 2,0 điểm</p>
          </div>
          <div>
            <p className="font-semibold text-slate-900">6 câu Tự luận</p>
            <p className="text-slate-500">Tự chấm · 3,0 điểm</p>
          </div>
        </div>
      </section>

      {!hasExams && !hasBlueprint ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600">
          Chưa có dữ liệu đề thi thử trong <code className="font-mono-num">src/data/lessonData.ts</code>.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data.exams.map((exam) => (
            <div
              key={exam.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5"
            >
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                  <FileText className="h-5 w-5" />
                </div>
                <h2 className="mt-3 text-lg font-bold text-slate-900">{exam.title}</h2>
                <p className="mt-1 text-sm text-slate-600">
                  {exam.items.length} câu hỏi · {data.durationMinutes} phút · Thang 10 điểm
                </p>
              </div>
              <div className="mt-5 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => startStandardExam(exam.id)}
                  className="min-h-[46px] w-full rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 whitespace-nowrap"
                >
                  Bắt đầu làm đề
                </button>
                <button
                  type="button"
                  onClick={() => openPrintStandard(exam.id)}
                  className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-950 whitespace-nowrap"
                >
                  <Printer className="h-4 w-4 shrink-0" />
                  In đề PDF
                </button>
              </div>
            </div>
          ))}

          {hasBlueprint && (
            <div className="flex flex-col justify-between rounded-2xl border border-blue-200 bg-blue-50/50 p-5">
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-700 text-white">
                  <Shuffle className="h-5 w-5" />
                </div>
                <h2 className="mt-3 text-lg font-bold text-slate-950">Đề trộn ngẫu nhiên</h2>
                <p className="mt-1 text-sm text-slate-700">
                  Mỗi vị trí lấy ngẫu nhiên 1 câu trong ngân hàng ma trận, không trùng lặp trong cùng một đề.
                </p>
              </div>
              <div className="mt-5 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={startMixedExam}
                  className="min-h-[46px] w-full rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 whitespace-nowrap"
                >
                  Tạo đề trộn &amp; thi ngay
                </button>
                <button
                  type="button"
                  onClick={openPrintMixed}
                  className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl border border-blue-300 bg-white px-4 py-2 text-sm font-semibold text-blue-800 transition-colors hover:bg-blue-50 whitespace-nowrap"
                >
                  <Printer className="h-4 w-4 shrink-0" />
                  Tạo &amp; in đề PDF
                </button>
              </div>
            </div>
          )}
        </div>
      )}
      {printModal}
    </div>
  );
};
