import type { ReactNode } from 'react';

export const C = {
  em: '#10B981',
  ro: '#F43F5E',
  am: '#F59E0B',
  sky: '#38BDF8',
  vi: '#A78BFA',
  sl: '#64748B',
};

export type Tone = 'n' | 'good' | 'bad' | 'warn' | 'info' | 'vi';

export const toneColor = (t: Tone = 'n'): string =>
  ({ n: C.sl, good: C.em, bad: C.ro, warn: C.am, info: C.sky, vi: C.vi })[t];

/** Greedy word wrap by approximate character budget. */
export function wrap(text: string, max: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let cur = '';
  for (const w of words) {
    if (!cur) cur = w;
    else if ((cur + ' ' + w).length <= max) cur += ' ' + w;
    else {
      lines.push(cur);
      cur = w;
    }
  }
  if (cur) lines.push(cur);
  return lines;
}

interface TxtProps {
  x: number;
  y: number;
  text: string | string[];
  size?: number;
  max?: number;
  anchor?: 'start' | 'middle' | 'end';
  weight?: number;
  lh?: number;
  fill?: string;
  muted?: boolean;
}

/** Multi-line SVG text; y is the baseline of the first line. */
export function Txt({ x, y, text, size = 10, max = 40, anchor = 'middle', weight = 400, lh, fill, muted }: TxtProps) {
  const lines = Array.isArray(text) ? text : wrap(text, max);
  const step = lh ?? size * 1.25;
  return (
    <text
      x={x}
      y={y}
      fontSize={size}
      textAnchor={anchor}
      fontWeight={weight}
      className={muted ? 'mut' : undefined}
      style={fill ? { fill } : undefined}
    >
      {lines.map((l, i) => (
        <tspan key={i} x={x} dy={i === 0 ? 0 : step}>
          {l}
        </tspan>
      ))}
    </text>
  );
}

export function Svg({ h, label, children }: { h: number; label: string; children: ReactNode }) {
  return (
    <svg viewBox={`0 0 340 ${h}`} className="dg w-full h-auto" role="img" aria-label={label}>
      <defs>
        <marker id="arw" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" style={{ fill: 'var(--muted)' }} />
        </marker>
      </defs>
      {children}
    </svg>
  );
}

/* ───────────────────────── Flowchart ───────────────────────── */

export interface FBox {
  t: string;
  s?: string;
  tone?: Tone;
}
export interface FRow {
  boxes: FBox[];
  labels?: string[];
  /** explicit edges [prevIndex, thisIndex] */
  edges?: [number, number][];
}

export function Flow({ rows, label }: { rows: FRow[]; label: string }) {
  const W = 340,
    pad = 6,
    gap = 8,
    vgap = 24;
  let y = 6;
  const laid = rows.map((row) => {
    const n = row.boxes.length;
    const bw = (W - pad * 2 - gap * (n - 1)) / n;
    const tMax = Math.max(8, Math.floor(bw / 6.0));
    const sMax = Math.max(8, Math.floor(bw / 5.0));
    const boxes = row.boxes.map((b, i) => {
      const tl = wrap(b.t, tMax);
      const sl = b.s ? wrap(b.s, sMax) : [];
      const h = 12 + tl.length * 13 + (sl.length ? sl.length * 11.5 + 2 : 0);
      return { ...b, tl, sl, h, x: pad + i * (bw + gap), w: bw };
    });
    const rh = Math.max(...boxes.map((b) => b.h));
    const out = { ...row, boxes, y, rh };
    y += rh + vgap;
    return out;
  });
  const H = y - vgap + 6;

  const edges: ReactNode[] = [];
  laid.forEach((row, ri) => {
    if (ri === 0) return;
    const prev = laid[ri - 1];
    const p = prev.boxes.length,
      n = row.boxes.length;
    let pairs: [number, number][] = row.edges ?? [];
    if (!row.edges) {
      if (p === n) pairs = row.boxes.map((_, i) => [i, i]);
      else if (p === 1) pairs = row.boxes.map((_, i) => [0, i]);
      else if (n === 1) pairs = prev.boxes.map((_, i) => [i, 0]);
      else pairs = row.boxes.map((_, j) => [Math.round((j * (p - 1)) / (n - 1)), j]);
    }
    pairs.forEach(([a, b], k) => {
      const src = prev.boxes[a],
        dst = row.boxes[b];
      if (!src || !dst) return;
      const sx = src.x + src.w / 2,
        sy = prev.y + prev.rh;
      const tx = dst.x + dst.w / 2,
        ty = row.y - 1;
      const my = sy + vgap / 2;
      const d = Math.abs(sx - tx) < 1 ? `M${sx},${sy} L${tx},${ty}` : `M${sx},${sy} L${sx},${my} L${tx},${my} L${tx},${ty}`;
      edges.push(
        <path key={`e${ri}-${k}`} d={d} fill="none" strokeWidth={1.4} style={{ stroke: 'var(--muted)' }} markerEnd="url(#arw)" />,
      );
      const lab = row.labels?.[b];
      if (lab) {
        const lw = lab.length * 5.6 + 8;
        edges.push(
          <g key={`l${ri}-${k}`}>
            <rect x={tx - lw / 2} y={my - 7} width={lw} height={13} rx={6} style={{ fill: 'var(--surface)' }} />
            <Txt x={tx} y={my + 3} text={[lab]} size={9} weight={700} />
          </g>,
        );
      }
    });
  });

  return (
    <Svg h={H} label={label}>
      {edges}
      {laid.map((row, ri) =>
        row.boxes.map((b, bi) => {
          const col = toneColor(b.tone);
          const top = row.y + (row.rh - b.h) / 2;
          return (
            <g key={`${ri}-${bi}`}>
              <rect
                x={b.x}
                y={row.y}
                width={b.w}
                height={row.rh}
                rx={8}
                strokeWidth={1.3}
                stroke={col}
                style={b.tone && b.tone !== 'n' ? { fill: col, fillOpacity: 0.13 } : { fill: 'var(--surface-2)' }}
              />
              <Txt x={b.x + b.w / 2} y={top + 18} text={b.tl} size={10.5} weight={600} lh={13} />
              {b.sl.length > 0 && <Txt x={b.x + b.w / 2} y={top + 18 + b.tl.length * 13 + 1} text={b.sl} size={9} lh={11.5} muted />}
            </g>
          );
        }),
      )}
    </Svg>
  );
}

/* ───────────────────────── Table ───────────────────────── */

export interface TableSpec {
  cols: string[];
  widths: number[];
  rows: string[][];
  hi?: number;
  hiCol?: number;
  note?: string;
}

export function Table({ spec, label }: { spec: TableSpec; label: string }) {
  const W = 336,
    x0 = 2,
    fs = 9.2,
    lh = 11.5;
  const colX: number[] = [];
  let acc = x0;
  spec.widths.forEach((w) => {
    colX.push(acc);
    acc += w * W;
  });
  const chars = spec.widths.map((w) => Math.max(5, Math.floor((w * W - 8) / 4.9)));
  const head = spec.cols.map((c, i) => wrap(c, chars[i]));
  const headH = Math.max(...head.map((l) => l.length)) * lh + 10;
  let y = 2 + headH;
  const rows = spec.rows.map((r) => {
    const cells = r.map((c, i) => wrap(c, chars[i]));
    const h = Math.max(...cells.map((l) => l.length)) * lh + 10;
    const out = { cells, y, h };
    y += h;
    return out;
  });
  const noteLines = spec.note ? wrap(spec.note, 62) : [];
  const H = y + 4 + (noteLines.length ? noteLines.length * 12 + 8 : 0);
  return (
    <Svg h={H} label={label}>
      <rect x={x0} y={2} width={W} height={headH} rx={6} style={{ fill: 'var(--surface-2)' }} />
      {spec.hiCol !== undefined && (
        <rect
          x={colX[spec.hiCol]}
          y={2}
          width={spec.widths[spec.hiCol] * W}
          height={y - 2}
          rx={6}
          fill={C.em}
          fillOpacity={0.08}
          stroke={C.em}
          strokeOpacity={0.5}
        />
      )}
      {head.map((l, i) => (
        <Txt key={i} x={colX[i] + 5} y={2 + 14} text={l} size={fs} weight={700} anchor="start" lh={lh} />
      ))}
      {rows.map((r, ri) => (
        <g key={ri}>
          {ri === spec.hi ? (
            <rect x={x0} y={r.y + 1} width={W} height={r.h - 2} rx={6} fill={C.em} fillOpacity={0.16} stroke={C.em} strokeWidth={1.3} />
          ) : (
            <line x1={x0} x2={x0 + W} y1={r.y + r.h} y2={r.y + r.h} strokeWidth={0.6} style={{ stroke: 'var(--line)' }} />
          )}
          {r.cells.map((l, ci) => (
            <Txt key={ci} x={colX[ci] + 5} y={r.y + 15} text={l} size={fs} weight={ci === 0 ? 700 : 400} anchor="start" lh={lh} />
          ))}
        </g>
      ))}
      {noteLines.length > 0 && <Txt x={170} y={y + 16} text={noteLines} size={9.5} weight={600} lh={12} fill={C.em} />}
    </Svg>
  );
}

/* ───────────────────────── Vertical timeline ───────────────────────── */

export interface TItem {
  when: string;
  what: string;
  tone?: Tone;
  hi?: boolean;
}

export function Timeline({ items, label }: { items: TItem[]; label: string }) {
  const lx = 96;
  let y = 10;
  const laid = items.map((it) => {
    const wl = wrap(it.when, 15);
    const tl = wrap(it.what, 38);
    const h = Math.max(wl.length, tl.length) * 12.5 + 16;
    const out = { ...it, wl, tl, y, h };
    y += h;
    return out;
  });
  return (
    <Svg h={y + 4} label={label}>
      <line x1={lx} x2={lx} y1={14} y2={y - 10} strokeWidth={2} style={{ stroke: 'var(--line)' }} />
      {laid.map((it, i) => {
        const col = toneColor(it.tone);
        return (
          <g key={i}>
            {it.hi && <rect x={lx + 8} y={it.y - 3} width={232} height={it.h - 4} rx={8} fill={col} fillOpacity={0.14} stroke={col} />}
            <circle cx={lx} cy={it.y + 7} r={it.hi ? 7 : 5} fill={col} />
            <Txt x={lx - 12} y={it.y + 11} text={it.wl} size={9.5} weight={700} anchor="end" lh={12.5} />
            <Txt x={lx + 16} y={it.y + 11} text={it.tl} size={9.8} anchor="start" lh={12.5} weight={it.hi ? 600 : 400} />
          </g>
        );
      })}
    </Svg>
  );
}

/* ───────────────────────── Horizontal bars ───────────────────────── */

export interface BarItem {
  label: string;
  value: number;
  display: string;
  tone?: Tone;
}

export function Bars({ items, title, label }: { items: BarItem[]; title: string; label: string }) {
  const x0 = 120,
    bw = 160,
    rh = 32;
  const H = 26 + items.length * rh + 6;
  return (
    <Svg h={H} label={label}>
      <Txt x={170} y={14} text={[title]} size={10} weight={700} muted />
      {items.map((it, i) => {
        const y = 26 + i * rh;
        const col = toneColor(it.tone);
        return (
          <g key={i}>
            <Txt x={x0 - 8} y={y + 15} text={wrap(it.label, 22)} size={9.5} weight={600} anchor="end" lh={11} />
            <rect x={x0} y={y + 5} width={bw} height={16} rx={8} style={{ fill: 'var(--surface-2)' }} />
            <rect x={x0} y={y + 5} width={(bw * it.value) / 100} height={16} rx={8} fill={col} />
            <Txt x={x0 + bw + 6} y={y + 17} text={[it.display]} size={9.5} weight={700} anchor="start" />
          </g>
        );
      })}
    </Svg>
  );
}

/* ───────────────────────── Tiles ───────────────────────── */

export interface Tile {
  big: string;
  small: string;
  tone?: Tone;
}

export function Tiles({ tiles, cols = 3, label }: { tiles: Tile[]; cols?: number; label: string }) {
  const gap = 6,
    W = 340;
  const tw = (W - gap * (cols + 1)) / cols;
  const sMax = Math.floor(tw / 5.0);
  const rowsN = Math.ceil(tiles.length / cols);
  const rowH: number[] = [];
  for (let r = 0; r < rowsN; r++) {
    const slice = tiles.slice(r * cols, r * cols + cols);
    rowH.push(Math.max(...slice.map((t) => 30 + wrap(t.small, sMax).length * 11.5 + 8)));
  }
  const H = rowH.reduce((a, b) => a + b + gap, gap);
  return (
    <Svg h={H} label={label}>
      {tiles.map((t, i) => {
        const r = Math.floor(i / cols),
          c = i % cols;
        const x = gap + c * (tw + gap);
        const y = gap + rowH.slice(0, r).reduce((a, b) => a + b + gap, 0);
        const col = toneColor(t.tone ?? 'info');
        return (
          <g key={i}>
            <rect x={x} y={y} width={tw} height={rowH[r]} rx={10} fill={col} fillOpacity={0.12} stroke={col} strokeWidth={1.2} />
            <Txt x={x + tw / 2} y={y + 22} text={[t.big]} size={Math.min(15, (tw - 10) / (t.big.length * 0.64))} weight={800} fill={col} />
            <Txt x={x + tw / 2} y={y + 38} text={wrap(t.small, sMax)} size={9.2} lh={11.5} />
          </g>
        );
      })}
    </Svg>
  );
}
