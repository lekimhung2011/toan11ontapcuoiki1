import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Shapes } from 'lucide-react';
import type { FigureType } from '../types/lesson';
import { FIGURE_LABELS } from '../types/lesson';

interface GeometryFigureProps {
  figure?: FigureType;
  defaultOpen?: boolean;
}

const DashedLine = ({
  monochrome,
  ...props
}: React.SVGProps<SVGLineElement> & { monochrome?: boolean }) => (
  <line
    stroke={monochrome ? '#334155' : '#64748b'}
    strokeWidth={monochrome ? '1.5' : '1.75'}
    strokeDasharray="6 5"
    strokeLinecap="round"
    {...props}
  />
);

const SolidLine = ({
  monochrome,
  ...props
}: React.SVGProps<SVGLineElement> & { monochrome?: boolean }) => (
  <line
    stroke={monochrome ? '#000000' : '#0f172a'}
    strokeWidth={monochrome ? '1.8' : '2'}
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  />
);

const VertexDot = ({
  cx,
  cy,
  monochrome,
}: {
  cx: number;
  cy: number;
  monochrome?: boolean;
}) => <circle cx={cx} cy={cy} r={monochrome ? '2.6' : '3'} fill={monochrome ? '#000000' : '#1e40af'} />;

const Label = ({
  x,
  y,
  children,
  anchor = 'middle',
  monochrome,
}: {
  x: number;
  y: number;
  children: string;
  anchor?: 'start' | 'middle' | 'end';
  monochrome?: boolean;
}) => (
  <text
    x={x}
    y={y}
    textAnchor={anchor}
    fill={monochrome ? '#000000' : '#0f172a'}
    fontSize="14"
    fontWeight="600"
    fontFamily="'Be Vietnam Pro', system-ui, sans-serif"
  >
    {children}
  </text>
);

export const FigureSvg: React.FC<{
  type: FigureType;
  className?: string;
  monochrome?: boolean;
}> = ({ type, className = 'w-full max-w-[280px] h-auto', monochrome = false }) => {
  switch (type) {
    case 'chop': {
      // S.ABCD: A back-left (hidden), B front-left, C front-right, D back-right, S apex
      const S = { x: 118, y: 26 };
      const A = { x: 96, y: 126 };
      const B = { x: 46, y: 184 };
      const C = { x: 196, y: 184 };
      const D = { x: 244, y: 126 };
      return (
        <svg viewBox="0 0 280 212" className={className} role="img" aria-label="Hình chóp S.ABCD">
          {/* Subtle front face shading (omitted in monochrome print) */}
          {!monochrome && (
            <>
              <polygon points={`${S.x},${S.y} ${B.x},${B.y} ${C.x},${C.y}`} fill="#eff6ff" opacity="0.55" />
              <polygon points={`${S.x},${S.y} ${C.x},${C.y} ${D.x},${D.y}`} fill="#e2e8f0" opacity="0.35" />
            </>
          )}
          {/* Hidden edges */}
          <DashedLine monochrome={monochrome} x1={S.x} y1={S.y} x2={A.x} y2={A.y} />
          <DashedLine monochrome={monochrome} x1={A.x} y1={A.y} x2={B.x} y2={B.y} />
          <DashedLine monochrome={monochrome} x1={A.x} y1={A.y} x2={D.x} y2={D.y} />
          {/* Visible edges */}
          <SolidLine monochrome={monochrome} x1={B.x} y1={B.y} x2={C.x} y2={C.y} />
          <SolidLine monochrome={monochrome} x1={C.x} y1={C.y} x2={D.x} y2={D.y} />
          <SolidLine monochrome={monochrome} x1={S.x} y1={S.y} x2={B.x} y2={B.y} />
          <SolidLine monochrome={monochrome} x1={S.x} y1={S.y} x2={C.x} y2={C.y} />
          <SolidLine monochrome={monochrome} x1={S.x} y1={S.y} x2={D.x} y2={D.y} />
          {/* Vertices */}
          <VertexDot monochrome={monochrome} cx={S.x} cy={S.y} />
          <VertexDot monochrome={monochrome} cx={A.x} cy={A.y} />
          <VertexDot monochrome={monochrome} cx={B.x} cy={B.y} />
          <VertexDot monochrome={monochrome} cx={C.x} cy={C.y} />
          <VertexDot monochrome={monochrome} cx={D.x} cy={D.y} />
          {/* Labels */}
          <Label monochrome={monochrome} x={S.x} y={S.y - 9}>S</Label>
          <Label monochrome={monochrome} x={A.x - 10} y={A.y - 4} anchor="end">A</Label>
          <Label monochrome={monochrome} x={B.x - 8} y={B.y + 14} anchor="end">B</Label>
          <Label monochrome={monochrome} x={C.x + 8} y={C.y + 14} anchor="start">C</Label>
          <Label monochrome={monochrome} x={D.x + 10} y={D.y + 4} anchor="start">D</Label>
        </svg>
      );
    }

    case 'tudien': {
      // ABCD: A apex, B front-left, C front-bottom, D right; BD hidden behind front faces ABC, ACD
      const A = { x: 132, y: 26 };
      const B = { x: 48, y: 142 };
      const C = { x: 144, y: 188 };
      const D = { x: 236, y: 134 };
      return (
        <svg viewBox="0 0 280 212" className={className} role="img" aria-label="Hình tứ diện ABCD">
          {!monochrome && (
            <>
              <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`} fill="#eff6ff" opacity="0.55" />
              <polygon points={`${A.x},${A.y} ${C.x},${C.y} ${D.x},${D.y}`} fill="#e2e8f0" opacity="0.35" />
            </>
          )}
          {/* Hidden edge */}
          <DashedLine monochrome={monochrome} x1={B.x} y1={B.y} x2={D.x} y2={D.y} />
          {/* Visible edges */}
          <SolidLine monochrome={monochrome} x1={A.x} y1={A.y} x2={B.x} y2={B.y} />
          <SolidLine monochrome={monochrome} x1={A.x} y1={A.y} x2={C.x} y2={C.y} />
          <SolidLine monochrome={monochrome} x1={A.x} y1={A.y} x2={D.x} y2={D.y} />
          <SolidLine monochrome={monochrome} x1={B.x} y1={B.y} x2={C.x} y2={C.y} />
          <SolidLine monochrome={monochrome} x1={C.x} y1={C.y} x2={D.x} y2={D.y} />
          <VertexDot monochrome={monochrome} cx={A.x} cy={A.y} />
          <VertexDot monochrome={monochrome} cx={B.x} cy={B.y} />
          <VertexDot monochrome={monochrome} cx={C.x} cy={C.y} />
          <VertexDot monochrome={monochrome} cx={D.x} cy={D.y} />
          <Label monochrome={monochrome} x={A.x} y={A.y - 9}>A</Label>
          <Label monochrome={monochrome} x={B.x - 10} y={B.y + 4} anchor="end">B</Label>
          <Label monochrome={monochrome} x={C.x} y={C.y + 18}>C</Label>
          <Label monochrome={monochrome} x={D.x + 10} y={D.y + 4} anchor="start">D</Label>
        </svg>
      );
    }

    case 'langtru': {
      // ABC.A'B'C': oblique/upright prism, top A'B'C', bottom ABC, AC hidden at back
      const A = { x: 64, y: 154 };
      const B = { x: 142, y: 188 };
      const C = { x: 224, y: 148 };
      const dx = 12;
      const dy = -102;
      const Ap = { x: A.x + dx, y: A.y + dy };
      const Bp = { x: B.x + dx, y: B.y + dy };
      const Cp = { x: C.x + dx, y: C.y + dy };
      return (
        <svg viewBox="0 0 280 212" className={className} role="img" aria-label="Hình lăng trụ ABC.A'B'C'">
          {!monochrome && (
            <polygon points={`${Ap.x},${Ap.y} ${Bp.x},${Bp.y} ${Cp.x},${Cp.y}`} fill="#eff6ff" opacity="0.6" />
          )}
          {/* Hidden edge AC */}
          <DashedLine monochrome={monochrome} x1={A.x} y1={A.y} x2={C.x} y2={C.y} />
          {/* Visible bottom */}
          <SolidLine monochrome={monochrome} x1={A.x} y1={A.y} x2={B.x} y2={B.y} />
          <SolidLine monochrome={monochrome} x1={B.x} y1={B.y} x2={C.x} y2={C.y} />
          {/* Side edges */}
          <SolidLine monochrome={monochrome} x1={A.x} y1={A.y} x2={Ap.x} y2={Ap.y} />
          <SolidLine monochrome={monochrome} x1={B.x} y1={B.y} x2={Bp.x} y2={Bp.y} />
          <SolidLine monochrome={monochrome} x1={C.x} y1={C.y} x2={Cp.x} y2={Cp.y} />
          {/* Top face */}
          <SolidLine monochrome={monochrome} x1={Ap.x} y1={Ap.y} x2={Bp.x} y2={Bp.y} />
          <SolidLine monochrome={monochrome} x1={Bp.x} y1={Bp.y} x2={Cp.x} y2={Cp.y} />
          <SolidLine monochrome={monochrome} x1={Cp.x} y1={Cp.y} x2={Ap.x} y2={Ap.y} />
          {[A, B, C, Ap, Bp, Cp].map((p, idx) => (
            <VertexDot key={idx} monochrome={monochrome} cx={p.x} cy={p.y} />
          ))}
          <Label monochrome={monochrome} x={A.x - 10} y={A.y + 4} anchor="end">A</Label>
          <Label monochrome={monochrome} x={B.x} y={B.y + 18}>B</Label>
          <Label monochrome={monochrome} x={C.x + 10} y={C.y + 4} anchor="start">C</Label>
          <Label monochrome={monochrome} x={Ap.x - 10} y={Ap.y - 2} anchor="end">A&apos;</Label>
          <Label monochrome={monochrome} x={Bp.x} y={Bp.y - 10}>B&apos;</Label>
          <Label monochrome={monochrome} x={Cp.x + 10} y={Cp.y - 2} anchor="start">C&apos;</Label>
        </svg>
      );
    }

    case 'hop': {
      // ABCD.A'B'C'D': bottom ABCD (A back-left hidden), top A'B'C'D'
      const A = { x: 88, y: 144 };
      const B = { x: 42, y: 186 };
      const C = { x: 188, y: 186 };
      const D = { x: 234, y: 144 };
      const dx = 8;
      const dy = -92;
      const Ap = { x: A.x + dx, y: A.y + dy };
      const Bp = { x: B.x + dx, y: B.y + dy };
      const Cp = { x: C.x + dx, y: C.y + dy };
      const Dp = { x: D.x + dx, y: D.y + dy };
      return (
        <svg viewBox="0 0 280 212" className={className} role="img" aria-label="Hình hộp ABCD.A'B'C'D'">
          {!monochrome && (
            <>
              <polygon points={`${Ap.x},${Ap.y} ${Bp.x},${Bp.y} ${Cp.x},${Cp.y} ${Dp.x},${Dp.y}`} fill="#eff6ff" opacity="0.55" />
              <polygon points={`${Cp.x},${Cp.y} ${Dp.x},${Dp.y} ${D.x},${D.y} ${C.x},${C.y}`} fill="#e2e8f0" opacity="0.3" />
            </>
          )}
          {/* Hidden edges meeting at A */}
          <DashedLine monochrome={monochrome} x1={A.x} y1={A.y} x2={B.x} y2={B.y} />
          <DashedLine monochrome={monochrome} x1={A.x} y1={A.y} x2={D.x} y2={D.y} />
          <DashedLine monochrome={monochrome} x1={A.x} y1={A.y} x2={Ap.x} y2={Ap.y} />
          {/* Visible bottom */}
          <SolidLine monochrome={monochrome} x1={B.x} y1={B.y} x2={C.x} y2={C.y} />
          <SolidLine monochrome={monochrome} x1={C.x} y1={C.y} x2={D.x} y2={D.y} />
          {/* Visible side edges */}
          <SolidLine monochrome={monochrome} x1={B.x} y1={B.y} x2={Bp.x} y2={Bp.y} />
          <SolidLine monochrome={monochrome} x1={C.x} y1={C.y} x2={Cp.x} y2={Cp.y} />
          <SolidLine monochrome={monochrome} x1={D.x} y1={D.y} x2={Dp.x} y2={Dp.y} />
          {/* Top face */}
          <SolidLine monochrome={monochrome} x1={Ap.x} y1={Ap.y} x2={Bp.x} y2={Bp.y} />
          <SolidLine monochrome={monochrome} x1={Bp.x} y1={Bp.y} x2={Cp.x} y2={Cp.y} />
          <SolidLine monochrome={monochrome} x1={Cp.x} y1={Cp.y} x2={Dp.x} y2={Dp.y} />
          <SolidLine monochrome={monochrome} x1={Dp.x} y1={Dp.y} x2={Ap.x} y2={Ap.y} />
          {[A, B, C, D, Ap, Bp, Cp, Dp].map((p, idx) => (
            <VertexDot key={idx} monochrome={monochrome} cx={p.x} cy={p.y} />
          ))}
          <Label monochrome={monochrome} x={A.x - 8} y={A.y - 4} anchor="end">A</Label>
          <Label monochrome={monochrome} x={B.x - 8} y={B.y + 14} anchor="end">B</Label>
          <Label monochrome={monochrome} x={C.x + 8} y={C.y + 14} anchor="start">C</Label>
          <Label monochrome={monochrome} x={D.x + 8} y={D.y + 6} anchor="start">D</Label>
          <Label monochrome={monochrome} x={Ap.x - 8} y={Ap.y - 8} anchor="end">A&apos;</Label>
          <Label monochrome={monochrome} x={Bp.x - 8} y={Bp.y - 6} anchor="end">B&apos;</Label>
          <Label monochrome={monochrome} x={Cp.x + 8} y={Cp.y - 6} anchor="start">C&apos;</Label>
          <Label monochrome={monochrome} x={Dp.x + 8} y={Dp.y - 8} anchor="start">D&apos;</Label>
        </svg>
      );
    }
  }
};

export const GeometryFigure: React.FC<GeometryFigureProps> = ({ figure, defaultOpen = false }) => {
  const [open, setOpen] = useState(defaultOpen);

  if (!figure || !FIGURE_LABELS[figure]) return null;

  return (
    <div className="my-3">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-1 whitespace-nowrap"
      >
        <Shapes className="h-4 w-4 text-blue-700 shrink-0" />
        <span>{open ? 'Ẩn hình' : 'Xem hình'}</span>
        {open ? (
          <ChevronUp className="h-4 w-4 text-slate-500 shrink-0" />
        ) : (
          <ChevronDown className="h-4 w-4 text-slate-500 shrink-0" />
        )}
      </button>

      {open && (
        <div className="mt-2.5 flex flex-col items-center rounded-xl border border-slate-200 bg-slate-50/70 p-4">
          <FigureSvg type={figure} />
          <p className="mt-2 text-xs text-slate-500">
            {FIGURE_LABELS[figure]} · Hình minh họa chung
          </p>
        </div>
      )}
    </div>
  );
};
