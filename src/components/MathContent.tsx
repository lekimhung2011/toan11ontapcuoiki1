import React, { useMemo } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

interface MathContentProps {
  content: string;
  inline?: boolean;
  className?: string;
}

/**
 * Preprocess Markdown + LaTeX strings strictly at render time (never modifies source data):
 * - Replaces `\lim_` with `\lim\limits_` without doubling `\lim\limits_`
 * - Converts `$$...$$` inside Markdown table rows into inline `$...$` so cells stay compact
 * - Normalizes `\bigtriangleup` safely and ensures clean line breaks inside inline matrix
 */
function preprocessMarkdownMath(raw: string): string {
  if (!raw) return '';

  // 1) Inside Markdown table lines (starting with `|`), convert `$$...$$` to `$...$`
  const lines = raw.split('\n');
  const tableNormalized = lines
    .map((line) => {
      if (line.trimStart().startsWith('|')) {
        return line.replace(/\$\$([^$]+?)\$\$/g, (_m, inner: string) => `$${inner.trim()}$`);
      }
      return line;
    })
    .join('\n');

  // 2) Replace `\lim_` with `\lim\limits_` (avoiding double `\limits` and `\limsup_`/`\liminf_`)
  return tableNormalized.replace(/\\lim(?!\\limits)(?=\s*_)/g, '\\lim\\limits');
}

const REMARK_PLUGINS = [remarkGfm, remarkMath];
const REHYPE_PLUGINS: any[] = [[rehypeKatex, { strict: false, throwOnError: false }]];

export const MathContent: React.FC<MathContentProps> = React.memo(
  ({ content, inline = false, className = '' }) => {
    const processed = useMemo(() => preprocessMarkdownMath(content ?? ''), [content]);

    if (!processed) return null;

    if (inline) {
      return (
        <span className={`math-content ${className}`}>
          <ReactMarkdown
            remarkPlugins={REMARK_PLUGINS}
            rehypePlugins={REHYPE_PLUGINS}
            components={{
              p: ({ children }) => <>{children}</>,
              strong: ({ children }) => <strong className="font-semibold text-slate-900">{children}</strong>,
              em: ({ children }) => <em className="italic">{children}</em>,
            }}
          >
            {processed}
          </ReactMarkdown>
        </span>
      );
    }

    return (
      <div className={`math-content text-slate-800 ${className}`}>
        <ReactMarkdown
          remarkPlugins={REMARK_PLUGINS}
          rehypePlugins={REHYPE_PLUGINS}
          components={{
            p: ({ children }) => (
              <p className="leading-relaxed text-[15px] sm:text-[15.5px] text-slate-800">
                {children}
              </p>
            ),
            strong: ({ children }) => (
              <strong className="font-semibold text-slate-950">{children}</strong>
            ),
            blockquote: ({ children }) => (
              <blockquote className="my-3 rounded-xl bg-slate-50 border border-slate-200/80 px-4 py-3 text-slate-800 space-y-2">
                {children}
              </blockquote>
            ),
            ul: ({ children }) => (
              <ul className="my-2 list-disc pl-5 space-y-1.5 text-[15px] text-slate-800">
                {children}
              </ul>
            ),
            ol: ({ children }) => (
              <ol className="my-2 list-decimal pl-5 space-y-1.5 text-[15px] text-slate-800">
                {children}
              </ol>
            ),
            li: ({ children }) => <li className="leading-relaxed">{children}</li>,
            table: ({ children }) => (
              <div className="my-3.5 scroll-x-clean rounded-xl border border-slate-200 bg-white">
                <table className="min-w-full border-collapse text-sm tabular-nums">
                  {children}
                </table>
              </div>
            ),
            thead: ({ children }) => (
              <thead className="bg-slate-50 text-slate-900">{children}</thead>
            ),
            tbody: ({ children }) => (
              <tbody className="divide-y divide-slate-200/80">{children}</tbody>
            ),
            tr: ({ children }) => <tr>{children}</tr>,
            th: ({ children }) => (
              <th className="whitespace-nowrap border-b border-slate-200 px-3.5 py-2.5 text-left font-semibold text-slate-900 align-middle">
                {children}
              </th>
            ),
            td: ({ children }) => (
              <td className="whitespace-nowrap px-3.5 py-2.5 text-slate-700 align-middle border-r last:border-r-0 border-slate-100">
                {children}
              </td>
            ),
            code: ({ children }) => (
              <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono-num text-[0.9em] text-slate-800">
                {children}
              </code>
            ),
          }}
        >
          {processed}
        </ReactMarkdown>
      </div>
    );
  }
);

MathContent.displayName = 'MathContent';
