import React, { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, Search, X } from 'lucide-react';
import { data } from '../lib/data';
import { normalizeSearchText } from '../lib/grading';
import { MathContent } from '../components/MathContent';

export const FormulasView: React.FC = () => {
  const [query, setQuery] = useState('');
  const [expandedIds, setExpandedIds] = useState<Set<number>>(
    () => new Set(data.contents.slice(0, 2).map((c) => c.id))
  );

  const normalizedQuery = normalizeSearchText(query.trim());

  const grouped = useMemo(() => {
    return data.chapters
      .map((ch) => {
        const chapterMatches =
          normalizedQuery.length > 0 &&
          normalizeSearchText(ch.title).includes(normalizedQuery);
        const contents = data.contents
          .filter((c) => c.chapter === ch.id)
          .filter((c) => {
            if (!normalizedQuery || chapterMatches) return true;
            const hay = normalizeSearchText(
              [c.title, c.focus, c.theory, ...(c.methods ?? [])].join(' ')
            );
            return hay.includes(normalizedQuery);
          });
        return { chapter: ch, contents };
      })
      .filter((g) => g.contents.length > 0);
  }, [normalizedQuery]);

  const toggleId = (id: number) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const expandAll = () => {
    setExpandedIds(new Set(data.contents.map((c) => c.id)));
  };

  const collapseAll = () => {
    setExpandedIds(new Set());
  };

  if (data.chapters.length === 0) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600">
        Chưa có dữ liệu công thức trong <code className="font-mono-num">src/data/lessonData.ts</code>.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Search header */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
        <h1 className="text-xl font-bold text-slate-950">Tra cứu công thức</h1>
        <p className="mt-1 text-sm text-slate-600">
          Lý thuyết và bảng tóm tắt theo từng chủ đề. Hỗ trợ tìm kiếm có dấu hoặc không dấu.
        </p>

        <div className="mt-3.5 flex flex-col gap-2.5 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm công thức: cos 2x, cấp số nhân, Thalès, giới hạn..."
              className="min-h-[46px] w-full rounded-xl border border-slate-300 bg-white pl-10 pr-10 text-[15px] text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Xóa từ khóa"
                className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex gap-2 shrink-0">
            <button
              type="button"
              onClick={expandAll}
              className="min-h-[46px] flex-1 sm:flex-none rounded-xl border border-slate-300 bg-white px-4 text-sm font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap"
            >
              Mở tất cả
            </button>
            <button
              type="button"
              onClick={collapseAll}
              className="min-h-[46px] flex-1 sm:flex-none rounded-xl border border-slate-300 bg-white px-4 text-sm font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap"
            >
              Thu gọn
            </button>
          </div>
        </div>
      </section>

      {/* Accordion groups by chapter */}
      {grouped.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
          <p className="text-sm font-medium text-slate-700">
            Không tìm thấy nội dung phù hợp với &ldquo;{query}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => setQuery('')}
            className="mt-3 min-h-[40px] rounded-xl bg-blue-700 px-4 text-sm font-semibold text-white hover:bg-blue-800"
          >
            Xem tất cả công thức
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {grouped.map(({ chapter, contents }) => (
            <section
              key={chapter.id}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
            >
              <div className="border-b border-slate-100 bg-slate-50/70 px-4 py-3 sm:px-5">
                <h2 className="text-sm font-bold text-slate-900">{chapter.title}</h2>
              </div>

              <div className="divide-y divide-slate-100">
                {contents.map((c) => {
                  const isOpen = Boolean(normalizedQuery) || expandedIds.has(c.id);
                  return (
                    <div key={c.id}>
                      <button
                        type="button"
                        onClick={() => toggleId(c.id)}
                        aria-expanded={isOpen}
                        className="flex min-h-[56px] w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors hover:bg-slate-50/80 sm:px-5"
                      >
                        <div className="min-w-0">
                          <h3 className="text-[15px] font-semibold text-slate-900 leading-snug">
                            <span className="font-mono-num text-blue-700 mr-2">
                              {String(c.id).padStart(2, '0')}.
                            </span>
                            {c.title}
                          </h3>
                          <p className="mt-0.5 text-xs text-slate-500 truncate">{c.focus}</p>
                        </div>
                        {isOpen ? (
                          <ChevronUp className="h-5 w-5 shrink-0 text-slate-500" />
                        ) : (
                          <ChevronDown className="h-5 w-5 shrink-0 text-slate-400" />
                        )}
                      </button>

                      {isOpen && (
                        <div className="border-t border-slate-100 px-4 py-4 sm:px-5 sm:py-5 bg-white">
                          <MathContent content={c.theory} />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
};
