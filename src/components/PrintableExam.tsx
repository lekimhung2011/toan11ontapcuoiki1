import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { Printer, X } from 'lucide-react';
import { data, itemById } from '../lib/data';
import { formatNumberVi } from '../lib/grading';
import type { LessonItem } from '../types/lesson';
import { FIGURE_LABELS } from '../types/lesson';
import { FigureSvg } from './GeometryFigure';
import { MathContent } from './MathContent';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];
const STATEMENT_LETTERS = ['a', 'b', 'c', 'd'];

interface PrintableExamProps {
  open: boolean;
  title: string;
  itemIds: string[];
  allowIncludeAnswers: boolean;
  onClose: () => void;
}

function toPrintFilename(title: string): string {
  const ascii = title
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[đĐ]/g, 'd')
    .replace(/[^a-zA-Z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return `${ascii || 'De-on-tap'}-Toan-11`;
}

function areOptionsCompact(options: string[]): boolean {
  return options.length === 4 && options.every((opt) => opt.length <= 24 && !opt.includes('\n'));
}

interface NumberedItem {
  item: LessonItem;
  num: number;
}

interface ExamSheetContentProps {
  title: string;
  numberedItems: NumberedItem[];
  showFigures: boolean;
  includeAnswers: boolean;
  allowIncludeAnswers: boolean;
}

const ExamSheetContent: React.FC<ExamSheetContentProps> = ({
  title,
  numberedItems,
  showFigures,
  includeAnswers,
  allowIncludeAnswers,
}) => {
  const dt1Items = numberedItems.filter((x) => x.item.type === 'DT1');
  const dt2Items = numberedItems.filter((x) => x.item.type === 'DT2');
  const dt3Items = numberedItems.filter((x) => x.item.type === 'DT3');
  const tlItems = numberedItems.filter((x) => x.item.type === 'TL');

  const showAnswerSection = includeAnswers && allowIncludeAnswers;
  const detailedSolutions = numberedItems.filter(
    (x) => typeof x.item.solution === 'string' && x.item.solution.trim().length > 0
  );

  return (
    <div className="print-sheet bg-white text-black">
      {/* Classic Vietnamese test header */}
      <div className="border-b-2 border-black pb-3">
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 print:grid-cols-2 items-start">
          <div className="text-center">
            <p className="text-[10pt] font-bold uppercase tracking-wide">
              {data.school || 'ÔN TẬP CUỐI HỌC KÌ 1'}
            </p>
            <p className="text-[10pt] font-semibold">MÔN: TOÁN – KHỐI 11</p>
            <p className="mt-1 text-[9pt] italic">
              (Đề gồm {numberedItems.length} câu · Thang điểm 10)
            </p>
          </div>
          <div className="text-center">
            <p className="text-[12pt] font-bold uppercase">{title}</p>
            <p className="mt-0.5 text-[10pt] font-medium">
              Thời gian làm bài: {data.durationMinutes} phút
            </p>
            <p className="text-[9pt] italic">(Không kể thời gian phát đề)</p>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1.5 border-t border-slate-400 pt-2 text-[10pt]">
          <span className="flex-1 min-w-[200px]">
            Họ và tên thí sinh: ....................................................
          </span>
          <span className="whitespace-nowrap">Lớp: .............</span>
          <span className="whitespace-nowrap">Điểm: .............</span>
        </div>
      </div>

      {/* PHẦN I: DT1 */}
      {dt1Items.length > 0 && (
        <section className="mt-4">
          <h2 className="print-keep-with-next text-[11pt] font-bold uppercase text-black">
            PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn ({dt1Items.length} câu · 0,25 điểm/câu)
          </h2>
          <p className="print-keep-with-next mt-0.5 mb-2 text-[9.5pt] italic text-slate-700">
            Thí sinh khoanh tròn vào một chữ cái A, B, C hoặc D trước phương án trả lời đúng.
          </p>

          <div className="space-y-3">
            {dt1Items.map(({ item, num }) => {
              const opts = Array.isArray(item.options) ? item.options : [];
              const compact = areOptionsCompact(opts);
              return (
                <div key={item.id} className="print-question">
                  <div className="flex items-start gap-1.5 text-[10.5pt] leading-[1.48]">
                    <span className="font-bold shrink-0">Câu {num}.</span>
                    <div className="min-w-0 flex-1">
                      <MathContent content={item.question} />
                    </div>
                  </div>

                  {showFigures && item.figure && FIGURE_LABELS[item.figure] && (
                    <div className="my-1.5 flex flex-col items-center">
                      <FigureSvg
                        type={item.figure}
                        monochrome
                        className="w-[175px] h-auto"
                      />
                      <span className="text-[8.5pt] italic text-slate-600">
                        {FIGURE_LABELS[item.figure]} (Hình minh họa chung)
                      </span>
                    </div>
                  )}

                  {opts.length > 0 && (
                    <div
                      className={`mt-1.5 grid gap-x-4 gap-y-1 text-[10pt] ${
                        compact ? 'grid-cols-2 sm:grid-cols-4 print:grid-cols-4' : 'grid-cols-2'
                      }`}
                    >
                      {opts.map((opt, idx) => (
                        <div key={idx} className="flex items-baseline gap-1 min-w-0">
                          <span className="font-bold shrink-0">{OPTION_LETTERS[idx]}.</span>
                          <span className="min-w-0">
                            <MathContent content={opt} inline />
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* PHẦN II: DT2 */}
      {dt2Items.length > 0 && (
        <section className="mt-5">
          <h2 className="print-keep-with-next text-[11pt] font-bold uppercase text-black">
            PHẦN II. Câu trắc nghiệm đúng sai ({dt2Items.length} câu · 0,25 điểm/ý)
          </h2>
          <p className="print-keep-with-next mt-0.5 mb-2 text-[9.5pt] italic text-slate-700">
            Trong mỗi ý a), b), c), d) ở mỗi câu, thí sinh đánh dấu ✓ vào ô Đúng hoặc Sai.
          </p>

          <div className="space-y-3.5">
            {dt2Items.map(({ item, num }) => {
              const stmts = Array.isArray(item.statements) ? item.statements : [];
              return (
                <div key={item.id} className="print-question">
                  <div className="flex items-start gap-1.5 text-[10.5pt] leading-[1.48]">
                    <span className="font-bold shrink-0">Câu {num}.</span>
                    <div className="min-w-0 flex-1">
                      <MathContent content={item.question} />
                    </div>
                  </div>

                  {showFigures && item.figure && FIGURE_LABELS[item.figure] && (
                    <div className="my-1.5 flex flex-col items-center">
                      <FigureSvg
                        type={item.figure}
                        monochrome
                        className="w-[180px] h-auto"
                      />
                      <span className="text-[8.5pt] italic text-slate-600">
                        {FIGURE_LABELS[item.figure]} (Hình minh họa chung)
                      </span>
                    </div>
                  )}

                  {stmts.length > 0 && (
                    <table className="mt-1.5 w-full border-collapse text-[9.5pt]">
                      <thead>
                        <tr className="bg-slate-100">
                          <th className="w-9 text-center font-bold">Ý</th>
                          <th className="text-left font-bold">Mệnh đề</th>
                          <th className="w-16 text-center font-bold">Đúng</th>
                          <th className="w-16 text-center font-bold">Sai</th>
                        </tr>
                      </thead>
                      <tbody>
                        {stmts.map((stmt, idx) => (
                          <tr key={idx}>
                            <td className="text-center font-bold">{STATEMENT_LETTERS[idx]})</td>
                            <td>
                              <MathContent content={stmt} inline />
                            </td>
                            <td className="text-center align-middle">
                              <span className="inline-block h-3.5 w-3.5 border border-black" />
                            </td>
                            <td className="text-center align-middle">
                              <span className="inline-block h-3.5 w-3.5 border border-black" />
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* PHẦN III: DT3 */}
      {dt3Items.length > 0 && (
        <section className="mt-5">
          <h2 className="print-keep-with-next text-[11pt] font-bold uppercase text-black">
            PHẦN III. Câu trắc nghiệm trả lời ngắn ({dt3Items.length} câu · 0,5 điểm/câu)
          </h2>
          <p className="print-keep-with-next mt-0.5 mb-2 text-[9.5pt] italic text-slate-700">
            Thí sinh ghi kết quả dạng số nguyên, số thập phân hoặc phân số tối giản vào ô đáp số.
          </p>

          <div className="space-y-3">
            {dt3Items.map(({ item, num }) => (
              <div key={item.id} className="print-question">
                <div className="flex items-start gap-1.5 text-[10.5pt] leading-[1.48]">
                  <span className="font-bold shrink-0">Câu {num}.</span>
                  <div className="min-w-0 flex-1">
                    <MathContent content={item.question} />
                  </div>
                </div>

                {showFigures && item.figure && FIGURE_LABELS[item.figure] && (
                  <div className="my-1.5 flex flex-col items-center">
                    <FigureSvg
                      type={item.figure}
                      monochrome
                      className="w-[175px] h-auto"
                    />
                    <span className="text-[8.5pt] italic text-slate-600">
                      {FIGURE_LABELS[item.figure]} (Hình minh họa chung)
                    </span>
                  </div>
                )}

                <div className="mt-1.5 flex items-center gap-2 text-[10pt]">
                  <span className="font-semibold">Đáp số:</span>
                  <span className="inline-block h-7 w-40 border border-black" />
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* PHẦN IV: TL */}
      {tlItems.length > 0 && (
        <section className="mt-5">
          <h2 className="print-keep-with-next text-[11pt] font-bold uppercase text-black">
            PHẦN IV. Tự luận ({tlItems.length} câu · 0,5 điểm/câu)
          </h2>
          <p className="print-keep-with-next mt-0.5 mb-2 text-[9.5pt] italic text-slate-700">
            Thí sinh trình bày lời giải rõ ràng vào phần dòng kẻ bên dưới hoặc giấy thi.
          </p>

          <div className="space-y-4">
            {tlItems.map(({ item, num }) => (
              <div key={item.id} className="print-question">
                <div className="flex items-start gap-1.5 text-[10.5pt] leading-[1.48]">
                  <span className="font-bold shrink-0">Câu {num}.</span>
                  <div className="min-w-0 flex-1">
                    <MathContent content={item.question} />
                  </div>
                </div>

                {showFigures && item.figure && FIGURE_LABELS[item.figure] && (
                  <div className="my-1.5 flex flex-col items-center">
                    <FigureSvg
                      type={item.figure}
                      monochrome
                      className="w-[190px] h-auto"
                    />
                    <span className="text-[8.5pt] italic text-slate-600">
                      {FIGURE_LABELS[item.figure]} (Hình minh họa chung)
                    </span>
                  </div>
                )}

                {/* Crisp printable ruled lines using borders so they render without background graphics */}
                <div className="mt-2 space-y-5 pt-2" aria-hidden="true">
                  <div className="border-b border-dashed border-slate-400" />
                  <div className="border-b border-dashed border-slate-400" />
                  <div className="border-b border-dashed border-slate-400" />
                  <div className="border-b border-dashed border-slate-400" />
                  <div className="border-b border-dashed border-slate-400" />
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      <p className="mt-6 text-center text-[10pt] font-bold tracking-wide">
        ——————— HẾT ———————
      </p>

      {/* Optional Answer Key & Detailed Solutions */}
      {showAnswerSection && (
        <section className="print-page-break mt-8 pt-2 print:mt-0">
          <div className="border-b-2 border-black pb-2 text-center">
            <h2 className="text-[12pt] font-bold uppercase">ĐÁP ÁN &amp; HƯỚNG DẪN GIẢI</h2>
            <p className="mt-0.5 text-[10pt]">{title}</p>
          </div>

          {/* Quick key tables */}
          {dt1Items.length > 0 && (
            <div className="mt-3 print-question">
              <h3 className="text-[10pt] font-bold mb-1">Phần I – Trắc nghiệm 4 lựa chọn</h3>
              <table className="w-full border-collapse text-center text-[9.5pt]">
                <thead>
                  <tr className="bg-slate-100">
                    {dt1Items.map(({ num }) => (
                      <th key={num} className="font-bold">
                        {num}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    {dt1Items.map(({ item, num }) => (
                      <td key={num} className="font-bold">
                        {typeof item.answer === 'number' ? OPTION_LETTERS[item.answer] ?? '—' : '—'}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          )}

          {dt2Items.length > 0 && (
            <div className="mt-3 print-question">
              <h3 className="text-[10pt] font-bold mb-1">Phần II – Đúng / Sai</h3>
              <table className="w-full border-collapse text-center text-[9.5pt]">
                <thead>
                  <tr className="bg-slate-100">
                    <th className="w-20 font-bold">Câu</th>
                    <th className="font-bold">a)</th>
                    <th className="font-bold">b)</th>
                    <th className="font-bold">c)</th>
                    <th className="font-bold">d)</th>
                  </tr>
                </thead>
                <tbody>
                  {dt2Items.map(({ item, num }) => (
                    <tr key={num}>
                      <td className="font-bold">Câu {num}</td>
                      {[0, 1, 2, 3].map((idx) => (
                        <td key={idx} className="font-semibold">
                          {item.answers?.[idx] === true
                            ? 'Đúng'
                            : item.answers?.[idx] === false
                            ? 'Sai'
                            : '—'}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {dt3Items.length > 0 && (
            <div className="mt-3 print-question">
              <h3 className="text-[10pt] font-bold mb-1">Phần III – Trả lời ngắn</h3>
              <table className="w-full border-collapse text-center text-[9.5pt]">
                <thead>
                  <tr className="bg-slate-100">
                    {dt3Items.map(({ num }) => (
                      <th key={num} className="font-bold">
                        Câu {num}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    {dt3Items.map(({ item, num }) => (
                      <td key={num} className="font-mono-num font-bold">
                        {formatNumberVi(item.answer)}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          )}

          {detailedSolutions.length > 0 && (
            <div className="mt-4">
              <h3 className="print-keep-with-next text-[10.5pt] font-bold uppercase mb-2">
                Hướng dẫn giải chi tiết
              </h3>
              <div className="space-y-3">
                {detailedSolutions.map(({ item, num }) => (
                  <div key={item.id} className="print-question border-b border-slate-300 pb-2.5">
                    <p className="text-[10pt] font-bold mb-1">
                      Câu {num}{' '}
                      <span className="font-normal text-[9pt] text-slate-600">
                        (Mã {item.id})
                      </span>
                    </p>
                    <div className="text-[10pt]">
                      <MathContent content={item.solution ?? ''} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  );
};

export const PrintableExam: React.FC<PrintableExamProps> = ({
  open,
  title,
  itemIds,
  allowIncludeAnswers,
  onClose,
}) => {
  const [showFigures, setShowFigures] = useState(true);
  const [includeAnswers, setIncludeAnswers] = useState(false);

  useEffect(() => {
    if (!allowIncludeAnswers) setIncludeAnswers(false);
  }, [allowIncludeAnswers]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const numberedItems = useMemo<NumberedItem[]>(() => {
    const resolved: NumberedItem[] = [];
    itemIds.forEach((id) => {
      const it = itemById.get(id);
      if (it) {
        resolved.push({ item: it, num: resolved.length + 1 });
      }
    });
    return resolved;
  }, [itemIds]);

  const hasAnyFigure = useMemo(
    () => numberedItems.some((x) => Boolean(x.item.figure)),
    [numberedItems]
  );

  const handlePrint = () => {
    const originalTitle = document.title;
    document.title = toPrintFilename(title);

    const restoreTitle = () => {
      document.title = originalTitle;
      window.removeEventListener('afterprint', restoreTitle);
    };
    window.addEventListener('afterprint', restoreTitle);

    window.print();

    window.setTimeout(restoreTitle, 1500);
  };

  if (!open) return null;

  return (
    <>
      {/* On-screen preview modal (hidden when printing) */}
      <div
        className="fixed inset-0 z-50 flex flex-col bg-slate-900/60 backdrop-blur-[2px] print:hidden"
        role="dialog"
        aria-modal="true"
        aria-label={`Xem trước bản in: ${title}`}
      >
        {/* Modal toolbar */}
        <div className="border-b border-slate-200 bg-white px-4 py-3 sm:px-6">
          <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3">
            <div className="min-w-0">
              <h2 className="truncate text-base font-bold text-slate-950">
                Xem trước bản in PDF · {title}
              </h2>
              <p className="text-xs text-slate-500">
                Chọn &ldquo;Lưu dưới dạng PDF&rdquo; (Save as PDF) ở mục Máy in để tải về máy.
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900 shrink-0"
              aria-label="Đóng xem trước"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="mx-auto mt-3 flex max-w-5xl flex-wrap items-center gap-x-5 gap-y-2 border-t border-slate-100 pt-2.5 text-sm">
            {hasAnyFigure && (
              <label className="inline-flex cursor-pointer items-center gap-2 text-slate-800 select-none">
                <input
                  type="checkbox"
                  checked={showFigures}
                  onChange={(e) => setShowFigures(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-blue-700 focus:ring-blue-600"
                />
                <span>Hiện hình minh họa</span>
              </label>
            )}

            <label
              className={`inline-flex items-center gap-2 select-none ${
                allowIncludeAnswers
                  ? 'cursor-pointer text-slate-800'
                  : 'cursor-not-allowed text-slate-400'
              }`}
            >
              <input
                type="checkbox"
                disabled={!allowIncludeAnswers}
                checked={allowIncludeAnswers && includeAnswers}
                onChange={(e) => setIncludeAnswers(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-blue-700 focus:ring-blue-600 disabled:opacity-50"
              />
              <span>
                Kèm đáp án &amp; lời giải
                {!allowIncludeAnswers && ' (tạm khóa khi đang thi)'}
              </span>
            </label>
          </div>
        </div>

        {/* Scrollable A4 paper preview */}
        <div className="flex-1 overflow-y-auto bg-slate-200/80 p-3 sm:p-6">
          <div className="mx-auto w-full max-w-[794px] rounded-lg border border-slate-300 bg-white p-6 shadow-sm sm:p-10">
            <ExamSheetContent
              title={title}
              numberedItems={numberedItems}
              showFigures={showFigures}
              includeAnswers={includeAnswers}
              allowIncludeAnswers={allowIncludeAnswers}
            />
          </div>
        </div>

        {/* Modal bottom actions */}
        <div className="border-t border-slate-200 bg-white px-4 py-3 pb-safe sm:px-6">
          <div className="mx-auto flex max-w-5xl items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] rounded-xl border border-slate-300 bg-white px-5 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap"
            >
              Đóng
            </button>
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-blue-700 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-800 whitespace-nowrap"
            >
              <Printer className="h-4 w-4 shrink-0" />
              In đề / Lưu PDF
            </button>
          </div>
        </div>
      </div>

      {/* Actual print-only A4 portal mounted directly on body */}
      {typeof document !== 'undefined' &&
        createPortal(
          <div className="hidden print:block">
            <ExamSheetContent
              title={title}
              numberedItems={numberedItems}
              showFigures={showFigures}
              includeAnswers={includeAnswers}
              allowIncludeAnswers={allowIncludeAnswers}
            />
          </div>,
          document.body
        )}
    </>
  );
};
