import { AnimatePresence, motion } from 'framer-motion';
import {
  Baby,
  Brain,
  Droplets,
  Flame,
  Hand,
  HeartPulse,
  Microscope,
  Scissors,
  Utensils,
  X,
  Cookie,
  type LucideIcon,
} from 'lucide-react';
import type { ReactNode } from 'react';
import type { Difficulty, Question, Subject } from '../types/quiz';

export const SUBJECT_META: Record<Subject, { icon: LucideIcon; short: string; color: string }> = {
  'Pediatric Surgery': { icon: Baby, short: 'Peds', color: '#38BDF8' },
  Neurosurgery: { icon: Brain, short: 'Neuro', color: '#A78BFA' },
  CTVS: { icon: HeartPulse, short: 'CTVS', color: '#F43F5E' },
  'Plastic Surgery': { icon: Hand, short: 'Plastics', color: '#F472B6' },
  Urology: { icon: Droplets, short: 'Uro', color: '#22D3EE' },
  Oncology: { icon: Microscope, short: 'Onco', color: '#FB923C' },
  Gastrosurgery: { icon: Utensils, short: 'GI/HPB', color: '#FACC15' },
  'General Surgery': { icon: Scissors, short: 'GenSurg', color: '#10B981' },
  'Trauma & Burns': { icon: Flame, short: 'Trauma', color: '#EF4444' },
};

export function SubjectBadge({ subject, size = 'sm' }: { subject: Subject; size?: 'sm' | 'xs' }) {
  const m = SUBJECT_META[subject];
  const Icon = m.icon;
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full font-semibold ${size === 'sm' ? 'px-2.5 py-1 text-xs' : 'px-2 py-0.5 text-[10px]'}`}
      style={{ background: `${m.color}22`, color: m.color }}
    >
      <Icon size={size === 'sm' ? 13 : 11} strokeWidth={2.4} />
      {subject}
    </span>
  );
}

const DIFF_STYLE: Record<Difficulty, string> = {
  Moderate: 'bg-sky-500/15 text-sky-500',
  Hard: 'bg-violet-500/15 text-violet-400',
  'NEET-SS-Trap': 'bg-rose-500/15 text-rose-500',
};

export function DifficultyBadge({ d }: { d: Difficulty }) {
  return (
    <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${DIFF_STYLE[d]}`}>
      {d === 'NEET-SS-Trap' ? '⚠ Trap' : d}
    </span>
  );
}

export function ProgressRing({
  value,
  size = 56,
  stroke = 6,
  color = '#10B981',
  children,
}: {
  value: number;
  size?: number;
  stroke?: number;
  color?: string;
  children?: ReactNode;
}) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative grid place-items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={stroke} style={{ stroke: 'var(--surface-2)' }} />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          animate={{ strokeDashoffset: c * (1 - Math.min(1, Math.max(0, value))) }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
        />
      </svg>
      <div className="absolute inset-0 grid place-items-center">{children}</div>
    </div>
  );
}

export function Modal({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="absolute inset-0 z-50 flex items-end justify-center bg-black/60 p-3 sm:items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={title}
            className="max-h-[88%] w-full overflow-y-auto rounded-3xl border border-line bg-surface p-5 shadow-2xl"
            initial={{ y: 40, scale: 0.97 }}
            animate={{ y: 0, scale: 1 }}
            exit={{ y: 40, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-lg font-bold">{title}</h2>
              <button aria-label="Close" onClick={onClose} className="grid h-11 w-11 place-items-center rounded-full hover:bg-surface-2">
                <X size={20} />
              </button>
            </div>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function BrownieCard({ q, compact }: { q: Question; compact?: boolean }) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-amber-500/50 bg-gradient-to-br from-amber-500/20 via-amber-500/10 to-transparent p-4">
      <div className="absolute -right-4 -top-4 text-6xl opacity-15 select-none">🍫</div>
      <div className="mb-1 flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-widest text-amber-500">
        <Cookie size={14} strokeWidth={2.6} /> Knowledge Brownie
      </div>
      <h4 className="mb-1 text-[15px] font-bold text-ink">{q.knowledgeBrownie.title}</h4>
      <p className={`leading-relaxed text-ink/90 ${compact ? 'text-[13px]' : 'text-sm'}`}>{q.knowledgeBrownie.pearl}</p>
      {q.knowledgeBrownie.reference && (
        <p className="mt-2 text-[11px] font-semibold text-amber-500">📖 {q.knowledgeBrownie.reference}</p>
      )}
    </div>
  );
}

export function Segmented<T extends string | number>({
  options,
  value,
  onChange,
  render,
}: {
  options: readonly T[];
  value: T;
  onChange: (v: T) => void;
  render?: (v: T) => ReactNode;
}) {
  return (
    <div className="grid gap-1.5 rounded-2xl bg-surface-2 p-1.5" style={{ gridTemplateColumns: `repeat(${options.length}, 1fr)` }}>
      {options.map((o) => {
        const active = o === value;
        return (
          <button
            key={String(o)}
            onClick={() => onChange(o)}
            className={`relative min-h-12 rounded-xl text-sm font-bold transition-colors ${active ? 'text-white' : 'text-muted'}`}
          >
            {active && (
              <motion.span layoutId={`seg-${options.join('-')}`} className="absolute inset-0 rounded-xl bg-emerald-500 shadow" transition={{ type: 'spring', stiffness: 500, damping: 35 }} />
            )}
            <span className="relative">{render ? render(o) : o}</span>
          </button>
        );
      })}
    </div>
  );
}

export function SectionTitle({ children, right }: { children: ReactNode; right?: ReactNode }) {
  return (
    <div className="mb-2 mt-5 flex items-center justify-between">
      <h3 className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-muted">{children}</h3>
      {right}
    </div>
  );
}
