import { motion } from 'framer-motion';
import { ArrowRight, Bookmark, BookmarkCheck, CheckCircle2, ChevronDown, Pause, SkipForward, XCircle } from 'lucide-react';
import { useState } from 'react';
import { streakLabel } from '../lib/game';
import type { Question } from '../types/quiz';
import { DiagramView } from './diagrams';
import { BrownieCard } from './ui';

const LETTERS = ['A', 'B', 'C', 'D'];

export function AnswerKey({ q, order, selected }: { q: Question; order: number[]; selected: number | null }) {
  const correctPos = order.indexOf(q.correctIndex);
  const selPos = selected === null ? -1 : order.indexOf(selected);
  return (
    <div className="space-y-1.5">
      <div className="flex gap-2 rounded-xl bg-emerald-500/10 px-3 py-2 text-sm">
        <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-emerald-500" />
        <span>
          <b className="text-emerald-500">{LETTERS[correctPos]}.</b> {q.options[q.correctIndex]}
        </span>
      </div>
      {selected !== null && selected !== q.correctIndex && (
        <div className="flex gap-2 rounded-xl bg-rose-500/10 px-3 py-2 text-sm">
          <XCircle size={18} className="mt-0.5 shrink-0 text-rose-500" />
          <span>
            <b className="text-rose-500">Your pick {LETTERS[selPos]}.</b> {q.options[selected]}
          </span>
        </div>
      )}
    </div>
  );
}

/** Explanation + diagram + brownie, used by both the feedback sheet and review. */
export function TeachingBlock({ q, correct }: { q: Question; correct: boolean }) {
  const [open, setOpen] = useState(!correct);
  return (
    <div className="space-y-3">
      {correct && <BrownieCard q={q} />}
      {correct && (
        <button
          onClick={() => setOpen((o) => !o)}
          className="flex min-h-12 w-full items-center justify-between rounded-xl border border-line px-4 text-sm font-semibold"
        >
          {open ? 'Hide' : 'Show'} full explanation & diagram
          <ChevronDown size={18} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
        </button>
      )}
      {open && (
        <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="space-y-3">
          <div className="rounded-2xl border border-line bg-surface-2/60 p-4">
            <h4 className="mb-1 text-[11px] font-extrabold uppercase tracking-widest text-muted">Why</h4>
            <p className="text-sm leading-relaxed">{q.explanation}</p>
          </div>
          <DiagramView type={q.diagramType} fallbackTitle={q.knowledgeBrownie.title} />
        </motion.div>
      )}
      {!correct && <BrownieCard q={q} compact />}
    </div>
  );
}

interface SheetProps {
  q: Question;
  order: number[];
  selected: number | null;
  xp: number;
  streak: number;
  isLast: boolean;
  bookmarked: boolean;
  onBookmark: () => void;
  onNext: () => void;
}

export function FeedbackSheet({ q, order, selected, xp, streak, isLast, bookmarked, onBookmark, onNext }: SheetProps) {
  const correct = selected === q.correctIndex;
  const skipped = selected === null;
  const label = streakLabel(streak);
  return (
    <>
      <motion.div className="absolute inset-0 z-30 bg-black/50" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
      <motion.section
        role="dialog"
        aria-label="Answer feedback"
        className="absolute inset-x-0 bottom-0 z-40 flex max-h-[88%] flex-col rounded-t-[28px] border-t border-line bg-bg shadow-2xl"
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: 'spring', stiffness: 320, damping: 34 }}
      >
        <div className="mx-auto mt-2 h-1.5 w-10 rounded-full bg-line" />
        <div
          className={`mx-4 mt-3 flex items-center gap-3 rounded-2xl px-4 py-3 ${
            correct ? 'bg-emerald-500/15 text-emerald-500' : 'bg-rose-500/15 text-rose-500'
          }`}
        >
          {correct ? <CheckCircle2 size={28} /> : skipped ? <SkipForward size={28} /> : <XCircle size={28} />}
          <div className="flex-1">
            <div className="text-lg font-extrabold">{correct ? 'Clean incision!' : skipped ? 'Skipped' : 'Not quite'}</div>
            <div className="text-xs font-semibold opacity-90">
              {correct ? `+${xp} XP${label ? ` · 🔥 ${label}` : ''}` : 'Streak reset — learn the trap below'}
            </div>
          </div>
          <button
            aria-label={bookmarked ? 'Remove bookmark' : 'Bookmark question'}
            onClick={onBookmark}
            className="grid h-11 w-11 place-items-center rounded-xl bg-black/10"
          >
            {bookmarked ? <BookmarkCheck size={20} /> : <Bookmark size={20} />}
          </button>
        </div>
        <div className="no-scrollbar flex-1 space-y-3 overflow-y-auto px-4 pb-4 pt-3">
          <AnswerKey q={q} order={order} selected={selected} />
          <TeachingBlock q={q} correct={correct} />
          <p className="flex items-center justify-center gap-1 text-[11px] text-muted">
            <Pause size={11} /> Clock paused while you review
          </p>
        </div>
        <div className="border-t border-line px-4 pb-5 pt-3">
          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={onNext}
            className="flex min-h-14 w-full items-center justify-center gap-2 rounded-2xl bg-emerald-500 text-base font-extrabold text-white"
          >
            {isLast ? 'Close case · Operative report' : 'Next patient'} <ArrowRight size={20} />
          </motion.button>
        </div>
      </motion.section>
    </>
  );
}
