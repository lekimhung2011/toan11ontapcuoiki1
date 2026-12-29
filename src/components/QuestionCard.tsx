import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import type { ExamAttemptItemAnswer, LessonItem } from '../types/lesson';
import { LEVEL_LABELS } from '../types/lesson';
import {
  formatNumberVi,
  formatScoreVi,
  gradeItem,
  isDT3AnswerCorrect,
  TYPE_MAX_POINTS,
} from '../lib/grading';
import { MathContent } from './MathContent';
import { GeometryFigure } from './GeometryFigure';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];
const STATEMENT_LETTERS = ['a', 'b', 'c', 'd'];

interface QuestionCardProps {
  item: LessonItem;
  indexLabel?: string; // e.g., "Câu 1"
  mode: 'practice' | 'exam' | 'review';
  answer?: ExamAttemptItemAnswer;
  onChangeAnswer?: (next: ExamAttemptItemAnswer) => void;
  onPracticeSubmit?: (item: LessonItem, ans: ExamAttemptItemAnswer) => void;
  initialChecked?: boolean;
  showSupplementaryLabel?: boolean;
  onRetry?: () => void;
  defaultShowFigure?: boolean;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  item,
  indexLabel,
  mode,
  answer,
  onChangeAnswer,
  onPracticeSubmit,
  initialChecked = false,
  showSupplementaryLabel = true,
  onRetry,
  defaultShowFigure = false,
}) => {
  const [checked, setChecked] = useState(initialChecked || mode === 'review');
  const [showSolutionTL, setShowSolutionTL] = useState(mode === 'review');
  const [dt3Draft, setDt3Draft] = useState(answer?.dt3 ?? '');

  useEffect(() => {
    setDt3Draft(answer?.dt3 ?? '');
  }, [item.id, answer?.dt3]);

  useEffect(() => {
    if (mode === 'review') {
      setChecked(true);
      setShowSolutionTL(true);
    } else if (mode === 'exam') {
      setChecked(false);
      setShowSolutionTL(false);
    } else {
      setChecked(initialChecked);
      setShowSolutionTL(initialChecked);
    }
  }, [item.id, mode, initialChecked]);

  const maxPts = TYPE_MAX_POINTS[item.type];
  const isRevealed = mode === 'review' || (mode === 'practice' && checked);
  const graded = isRevealed ? gradeItem(item, answer) : null;

  const metaParts: string[] = [];
  if (item.type === 'DT1') metaParts.push('Trắc nghiệm 1 đáp án');
  else if (item.type === 'DT2') metaParts.push('Đúng / Sai (4 ý)');
  else if (item.type === 'DT3') metaParts.push('Trả lời ngắn');
  else metaParts.push('Tự luận');

  if (item.level) metaParts.push(LEVEL_LABELS[item.level]);
  metaParts.push(`${formatNumberVi(maxPts)} điểm`);

  const handleDT1Pick = (idx: number) => {
    if (mode === 'review') return;
    if (mode === 'practice' && checked) return;
    const next: ExamAttemptItemAnswer = { ...answer, dt1: idx };
    onChangeAnswer?.(next);
    if (mode === 'practice') {
      setChecked(true);
      onPracticeSubmit?.(item, next);
    }
  };

  const handleDT2Pick = (stmtIdx: number, val: boolean) => {
    if (mode === 'review') return;
    if (mode === 'practice' && checked) return;
    const prevArr = Array.isArray(answer?.dt2) ? [...answer.dt2] : [null, null, null, null];
    prevArr[stmtIdx] = val;
    const next: ExamAttemptItemAnswer = { ...answer, dt2: prevArr };
    onChangeAnswer?.(next);
  };

  const handleDT2Check = () => {
    const next: ExamAttemptItemAnswer = {
      ...answer,
      dt2: Array.isArray(answer?.dt2) ? answer.dt2 : [null, null, null, null],
    };
    setChecked(true);
    onPracticeSubmit?.(item, next);
  };

  const handleDT3Input = (val: string) => {
    setDt3Draft(val);
    onChangeAnswer?.({ ...answer, dt3: val });
  };

  const handleDT3Check = () => {
    const next: ExamAttemptItemAnswer = { ...answer, dt3: dt3Draft };
    setChecked(true);
    onPracticeSubmit?.(item, next);
  };

  const handleTLSelfScore = (score: 0 | 0.25 | 0.5) => {
    const next: ExamAttemptItemAnswer = { ...answer, tlSelfScore: score };
    onChangeAnswer?.(next);
    if (mode === 'practice') {
      setChecked(true);
      setShowSolutionTL(true);
      onPracticeSubmit?.(item, next);
    } else if (mode === 'review') {
      onPracticeSubmit?.(item, next);
    }
  };

  const handleResetPractice = () => {
    setChecked(false);
    setShowSolutionTL(false);
    setDt3Draft('');
    onChangeAnswer?.({});
    onRetry?.();
  };

  const dt2Arr = Array.isArray(answer?.dt2) ? answer.dt2 : [null, null, null, null];
  const dt2AllAnswered = dt2Arr.every((v) => v === true || v === false);

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6">
      {/* Header metadata - unboxed clean typography */}
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-100 pb-3">
        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
          {indexLabel && (
            <span className="text-base font-bold text-blue-800">{indexLabel}</span>
          )}
          <span className="text-xs sm:text-[13px] text-slate-500">
            {metaParts.join(' · ')}
          </span>
          {showSupplementaryLabel && item.supplementary && (
            <span className="text-xs font-semibold text-amber-700">
              · Bổ trợ
            </span>
          )}
        </div>
        <span className="font-mono-num text-xs text-slate-400">Mã {item.id}</span>
      </div>

      {/* Question stem */}
      <div className="mt-4">
        <MathContent content={item.question} />
      </div>

      {/* Collapsible SVG geometry figure */}
      {item.figure && <GeometryFigure figure={item.figure} defaultOpen={defaultShowFigure} />}

      {/* DT1: Multiple choice */}
      {item.type === 'DT1' && Array.isArray(item.options) && (
        <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {item.options.map((opt, idx) => {
            const isSelected = answer?.dt1 === idx;
            const isCorrectOpt = item.answer === idx;

            let btnStyle =
              'border-slate-200 bg-white text-slate-800 hover:border-blue-400 hover:bg-blue-50/40';
            let statusIcon: React.ReactNode = null;

            if (isRevealed) {
              if (isCorrectOpt) {
                btnStyle = 'border-emerald-500 bg-emerald-50 text-emerald-950';
                statusIcon = (
                  <span className="ml-auto inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-emerald-700">
                    <CheckCircle2 className="h-4 w-4" />
                    Đúng
                  </span>
                );
              } else if (isSelected && !isCorrectOpt) {
                btnStyle = 'border-rose-400 bg-rose-50 text-rose-950';
                statusIcon = (
                  <span className="ml-auto inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-rose-700">
                    <XCircle className="h-4 w-4" />
                    Sai
                  </span>
                );
              } else {
                btnStyle = 'border-slate-200 bg-slate-50/60 text-slate-500';
              }
            } else if (isSelected) {
              btnStyle = 'border-blue-700 bg-blue-50 text-blue-950 ring-1 ring-blue-700';
            }

            return (
              <button
                key={idx}
                type="button"
                disabled={mode === 'review' || (mode === 'practice' && checked)}
                onClick={() => handleDT1Pick(idx)}
                className={`flex min-h-[52px] w-full items-center gap-3 rounded-xl border px-3.5 py-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 disabled:cursor-default ${btnStyle}`}
              >
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-sm font-bold ${
                    isRevealed && isCorrectOpt
                      ? 'bg-emerald-600 text-white'
                      : isRevealed && isSelected && !isCorrectOpt
                      ? 'bg-rose-600 text-white'
                      : isSelected
                      ? 'bg-blue-700 text-white'
                      : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  {OPTION_LETTERS[idx]}
                </span>
                <span className="min-w-0 flex-1 text-[15px] leading-snug">
                  <MathContent content={opt} inline />
                </span>
                {statusIcon}
              </button>
            );
          })}
        </div>
      )}

      {/* DT2: 4 True/False statements */}
      {item.type === 'DT2' && Array.isArray(item.statements) && (
        <div className="mt-4 divide-y divide-slate-200 rounded-xl border border-slate-200">
          {item.statements.map((stmt, idx) => {
            const pick = dt2Arr[idx];
            const truth = item.answers?.[idx];
            const isCorrectPick = isRevealed && (pick === true || pick === false) && pick === truth;
            const isWrongPick = isRevealed && pick !== truth;

            return (
              <div
                key={idx}
                className={`p-3.5 sm:p-4 ${
                  isRevealed
                    ? isCorrectPick
                      ? 'bg-emerald-50/60'
                      : 'bg-rose-50/50'
                    : 'bg-white'
                }`}
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex min-w-0 flex-1 gap-2.5 text-[15px] leading-relaxed text-slate-800">
                    <span className="font-bold text-slate-900 shrink-0">
                      {STATEMENT_LETTERS[idx]})
                    </span>
                    <div className="min-w-0 flex-1">
                      <MathContent content={stmt} inline />
                      {isRevealed && (
                        <div className="mt-1.5 flex flex-wrap items-center gap-x-2 text-xs font-medium">
                          {isCorrectPick ? (
                            <span className="inline-flex items-center gap-1 text-emerald-700">
                              <CheckCircle2 className="h-3.5 w-3.5" />
                              Chính xác (+0,25đ)
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-rose-700">
                              <XCircle className="h-3.5 w-3.5" />
                              {pick === null ? 'Chưa chọn' : 'Chưa đúng'} · Đáp án:{' '}
                              <strong>{truth ? 'Đúng' : 'Sai'}</strong>
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 sm:flex sm:shrink-0">
                    <button
                      type="button"
                      disabled={mode === 'review' || (mode === 'practice' && checked)}
                      onClick={() => handleDT2Pick(idx, true)}
                      className={`min-h-[44px] min-w-[78px] rounded-lg border px-3.5 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 disabled:cursor-default ${
                        pick === true
                          ? isRevealed
                            ? truth === true
                              ? 'border-emerald-600 bg-emerald-600 text-white'
                              : 'border-rose-600 bg-rose-600 text-white'
                            : 'border-blue-700 bg-blue-700 text-white'
                          : isRevealed && isWrongPick && truth === true
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-800'
                          : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      Đúng
                    </button>
                    <button
                      type="button"
                      disabled={mode === 'review' || (mode === 'practice' && checked)}
                      onClick={() => handleDT2Pick(idx, false)}
                      className={`min-h-[44px] min-w-[78px] rounded-lg border px-3.5 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 disabled:cursor-default ${
                        pick === false
                          ? isRevealed
                            ? truth === false
                              ? 'border-emerald-600 bg-emerald-600 text-white'
                              : 'border-rose-600 bg-rose-600 text-white'
                            : 'border-blue-700 bg-blue-700 text-white'
                          : isRevealed && isWrongPick && truth === false
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-800'
                          : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      Sai
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* DT2 practice check button */}
      {item.type === 'DT2' && mode === 'practice' && !checked && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-slate-500">
            {dt2AllAnswered
              ? 'Đã chọn đủ 4 ý, bấm để chấm điểm.'
              : 'Chọn Đúng hoặc Sai cho các ý rồi kiểm tra.'}
          </p>
          <button
            type="button"
            disabled={!dt2Arr.some((v) => v === true || v === false)}
            onClick={handleDT2Check}
            className="min-h-[44px] rounded-xl bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 disabled:bg-slate-300 disabled:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-1 whitespace-nowrap"
          >
            Kiểm tra đáp án
          </button>
        </div>
      )}

      {/* DT3: Short numeric answer */}
      {item.type === 'DT3' && (
        <div className="mt-4">
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            Đáp số (chấp nhận dấu phẩy, dấu chấm hoặc phân số a/b)
          </label>
          <div className="flex flex-col sm:flex-row gap-2.5">
            <input
              type="text"
              inputMode="text"
              disabled={mode === 'review' || (mode === 'practice' && checked)}
              value={dt3Draft}
              onChange={(e) => handleDT3Input(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && mode === 'practice' && !checked && dt3Draft.trim()) {
                  handleDT3Check();
                }
              }}
              placeholder="Ví dụ: 0,17 hoặc 1/4 hoặc -3"
              className="min-h-[48px] flex-1 rounded-xl border border-slate-300 bg-white px-4 text-base font-mono-num text-slate-900 placeholder:font-sans placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 disabled:bg-slate-50 disabled:text-slate-600"
            />
            {mode === 'practice' && !checked && (
              <button
                type="button"
                disabled={!dt3Draft.trim()}
                onClick={handleDT3Check}
                className="min-h-[48px] rounded-xl bg-blue-700 px-6 text-sm font-semibold text-white transition-colors hover:bg-blue-800 disabled:bg-slate-300 disabled:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 whitespace-nowrap"
              >
                Kiểm tra
              </button>
            )}
          </div>

          {isRevealed && (
            <div
              className={`mt-3 rounded-xl border p-3.5 ${
                isDT3AnswerCorrect(dt3Draft, item.answer)
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                  : 'border-rose-200 bg-rose-50 text-rose-950'
              }`}
            >
              <div className="flex flex-wrap items-center gap-2 text-sm font-semibold">
                {isDT3AnswerCorrect(dt3Draft, item.answer) ? (
                  <>
                    <CheckCircle2 className="h-4 w-4 text-emerald-700 shrink-0" />
                    <span>Chính xác (+0,5 điểm)</span>
                  </>
                ) : (
                  <>
                    <XCircle className="h-4 w-4 text-rose-700 shrink-0" />
                    <span>
                      {dt3Draft.trim() ? 'Chưa chính xác' : 'Chưa trả lời'} · Đáp số đúng:{' '}
                      <span className="font-mono-num">{formatNumberVi(item.answer)}</span>
                    </span>
                  </>
                )}
              </div>
              {item.solution && (
                <div className="mt-2 pt-2 border-t border-black/10 text-sm">
                  <span className="font-semibold text-slate-800">Hướng dẫn giải: </span>
                  <MathContent content={item.solution} inline />
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* TL: Essay / self-graded */}
      {item.type === 'TL' && (
        <div className="mt-4">
          {mode === 'exam' ? (
            <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700">
              <p className="font-medium text-slate-900">Câu tự luận làm ra giấy</p>
              <p className="mt-0.5 text-slate-600">
                Sau khi nộp bài, em sẽ xem hướng dẫn giải và tự chấm điểm 0 / 0,25 / 0,5.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {mode === 'practice' && (
                <button
                  type="button"
                  onClick={() => setShowSolutionTL((prev) => !prev)}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 whitespace-nowrap"
                >
                  {showSolutionTL ? (
                    <>
                      <EyeOff className="h-4 w-4 text-slate-500" />
                      Ẩn hướng dẫn giải
                    </>
                  ) : (
                    <>
                      <Eye className="h-4 w-4 text-blue-700" />
                      Xem hướng dẫn giải để tự chấm
                    </>
                  )}
                </button>
              )}

              {(showSolutionTL || mode === 'review') && (
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <p className="text-xs font-semibold text-slate-600 mb-1.5">
                    Hướng dẫn giải
                  </p>
                  {item.solution ? (
                    <MathContent content={item.solution} />
                  ) : (
                    <p className="text-sm text-slate-500">Chưa có lời giải chi tiết.</p>
                  )}

                  <div className="mt-4 pt-3.5 border-t border-slate-200">
                    <p className="text-sm font-medium text-slate-800 mb-2">
                      Tự chấm điểm câu này:
                    </p>
                    <div className="grid grid-cols-3 gap-2">
                      {([0, 0.25, 0.5] as const).map((val) => {
                        const active = answer?.tlSelfScore === val;
                        const label =
                          val === 0
                            ? '0 điểm'
                            : val === 0.25
                            ? '0,25 điểm'
                            : '0,5 điểm';
                        const activeClass =
                          val === 0.5
                            ? 'border-emerald-600 bg-emerald-600 text-white'
                            : val === 0.25
                            ? 'border-amber-600 bg-amber-600 text-white'
                            : 'border-rose-600 bg-rose-600 text-white';

                        return (
                          <button
                            key={val}
                            type="button"
                            onClick={() => handleTLSelfScore(val)}
                            className={`min-h-[44px] rounded-xl border px-3 py-2 text-sm font-semibold font-mono-num transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 whitespace-nowrap ${
                              active
                                ? activeClass
                                : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                            }`}
                          >
                            {label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Summary bar & optional solution for DT1/DT2 in revealed mode */}
      {isRevealed && graded && (item.type === 'DT1' || item.type === 'DT2') && (
        <div className="mt-4 rounded-xl bg-slate-50 border border-slate-200 px-3.5 py-2.5 text-sm">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-medium text-slate-800">
              {graded.score === graded.maxPoints ? (
                <CheckCircle2 className="h-4 w-4 text-emerald-700 shrink-0" />
              ) : graded.score > 0 ? (
                <AlertCircle className="h-4 w-4 text-amber-700 shrink-0" />
              ) : (
                <XCircle className="h-4 w-4 text-rose-700 shrink-0" />
              )}
              <span className="font-mono-num">
                Điểm: {formatScoreVi(graded.score)} / {formatScoreVi(graded.maxPoints)}
              </span>
            </div>

            {mode === 'practice' && (
              <button
                type="button"
                onClick={handleResetPractice}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-2.5 py-1 text-sm font-medium text-blue-700 hover:bg-blue-50 whitespace-nowrap"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Làm lại câu này
              </button>
            )}
          </div>

          {item.solution && (
            <div className="mt-2.5 border-t border-slate-200 pt-2.5 text-sm text-slate-800">
              <p className="mb-1 text-xs font-semibold text-slate-600">Hướng dẫn giải</p>
              <MathContent content={item.solution} />
            </div>
          )}
        </div>
      )}

      {/* Retry link for DT3/TL in practice mode */}
      {isRevealed && (item.type === 'DT3' || item.type === 'TL') && mode === 'practice' && (
        <div className="mt-3 flex justify-end">
          <button
            type="button"
            onClick={handleResetPractice}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-2.5 py-1 text-sm font-medium text-blue-700 hover:bg-blue-50 whitespace-nowrap"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Làm lại câu này
          </button>
        </div>
      )}
    </article>
  );
};
