import type { ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Clock, Home, RotateCcw, Target, Trophy, Zap } from 'lucide-react';
import { useMemo, useState } from 'react';
import { AnswerKey, TeachingBlock } from '../components/Feedback';
import { DifficultyBadge, SectionTitle, SubjectBadge, SUBJECT_META } from '../components/ui';
import { getRank } from '../lib/game';
import { useProfile, useQuestionPool } from '../store/useProfile';
import { SUBJECTS } from '../types/quiz';
import type { QuizConfig, QuizResult } from '../types/quiz';

type Filter = 'all' | 'wrong' | 'skipped' | 'correct';

interface Props {
  result: QuizResult;
  xpBefore?: number;
  onHome: () => void;
  onNewQuiz: () => void;
  onStart: (c: QuizConfig) => void;
}

export function OperativeReport({ result, xpBefore, onHome, onNewQuiz, onStart }: Props) {
  const pool = useQuestionPool();
  const totalXP = useProfile((s) => s.totalXP);
  const byId = useMemo(() => new Map(pool.map((q) => [q.id, q])), [pool]);
  const answers = result.answers.filter((a) => byId.has(a.questionId));
  const [filter, setFilter] = useState<Filter>('all');
  const [open, setOpen] = useState<string | null>(null);

  const correct = answers.filter((a) => a.correct).length;
  const skipped = answers.filter((a) => a.selected === null).length;
  const wrong = answers.length - correct - skipped;
  const accuracy = answers.length ? Math.round((correct / answers.length) * 100) : 0;
  const avgTime = answers.length ? Math.round(answers.reduce((s, a) => s + a.timeMs, 0) / answers.length / 1000) : 0;
  const retryIds = answers.filter((a) => !a.correct).map((a) => a.questionId);
  const rankUp = xpBefore !== undefined && getRank(xpBefore).index < getRank(totalXP).index ? getRank(totalXP).current : null;

  const subjectRows = SUBJECTS.map((s) => {
    const list = answers.filter((a) => byId.get(a.questionId)!.subject === s);
    return { s, n: list.length, c: list.filter((a) => a.correct).length };
  }).filter((r) => r.n > 0);

  const filtered = answers.filter((a) =>
    filter === 'all' ? true : filter === 'correct' ? a.correct : filter === 'skipped' ? a.selected === null : !a.correct && a.selected !== null,
  );

  const verdict =
    accuracy >= 80 ? 'Textbook operation 🏆' : accuracy >= 60 ? 'Solid case, minor complications' : accuracy >= 40 ? 'Stable — needs more rounds' : 'Back to the skills lab 📚';

  return (
    <div className="flex h-full flex-col">
      <main className="no-scrollbar flex-1 overflow-y-auto px-5 pb-6 pt-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-widest text-muted">Operative report</p>
            <h1 className="text-xl font-extrabold">{verdict}</h1>
          </div>
          <button aria-label="Home" onClick={onHome} className="grid h-12 w-12 place-items-center rounded-2xl bg-surface">
            <Home size={20} />
          </button>
        </div>
        <p className="mt-0.5 text-xs text-muted">
          {new Date(result.date).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })} ·{' '}
          {result.config.mode === 'simulation' ? 'NEET SS Simulation' : 'Arcade'} · {result.config.minutes} min
          {result.timedOut && <span className="font-bold text-rose-500"> · time expired</span>}
        </p>

        {rankUp && (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', delay: 0.3 }}
            className="mt-4 rounded-3xl bg-gradient-to-r from-amber-500 to-orange-500 p-4 text-center text-white shadow-lg shadow-amber-500/30"
          >
            <div className="text-3xl">{rankUp.emoji}</div>
            <div className="text-sm font-bold uppercase tracking-widest">Promoted!</div>
            <div className="text-xl font-extrabold">{rankUp.name}</div>
          </motion.div>
        )}

        {/* Score hero */}
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 rounded-3xl border border-line bg-gradient-to-br from-emerald-500/15 via-surface to-surface p-5"
        >
          <div className="flex items-end justify-between">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-widest text-muted">NEET SS score</p>
              <div className="text-5xl font-extrabold tabular-nums">
                {result.neetScore}
                <span className="text-xl text-muted"> / {result.maxScore}</span>
              </div>
              <p className="mt-1 text-xs font-semibold text-muted">
                +4 × {correct} · −1 × {wrong} · 0 × {skipped}
              </p>
            </div>
            <div className="text-right">
              <div className="flex items-center justify-end gap-1 text-2xl font-extrabold text-emerald-500">
                <Zap size={20} fill="currentColor" />+{result.xpEarned}
              </div>
              <p className="text-[11px] font-semibold text-muted">XP earned</p>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2">
            <Metric icon={<Target size={15} />} label="Accuracy" value={`${accuracy}%`} />
            <Metric icon={<Clock size={15} />} label="Avg / Q" value={`${avgTime}s`} />
            <Metric icon={<Trophy size={15} />} label="Best combo" value={`${result.bestStreak}`} />
          </div>
          <div className="mt-4 flex h-3 overflow-hidden rounded-full bg-surface-2">
            <div className="bg-emerald-500" style={{ width: `${(correct / Math.max(1, answers.length)) * 100}%` }} />
            <div className="bg-rose-500" style={{ width: `${(wrong / Math.max(1, answers.length)) * 100}%` }} />
          </div>
          <div className="mt-1.5 flex gap-3 text-[11px] font-semibold text-muted">
            <span className="text-emerald-500">● {correct} correct</span>
            <span className="text-rose-500">● {wrong} wrong</span>
            <span>● {skipped} skipped</span>
          </div>
        </motion.section>

        {/* Subject breakdown */}
        <SectionTitle>Specialty breakdown</SectionTitle>
        <div className="space-y-2.5 rounded-3xl border border-line bg-surface p-4">
          {subjectRows.map((r, i) => {
            const pct = Math.round((r.c / r.n) * 100);
            const col = pct >= 70 ? 'bg-emerald-500' : pct >= 40 ? 'bg-amber-500' : 'bg-rose-500';
            const Icon = SUBJECT_META[r.s].icon;
            return (
              <div key={r.s}>
                <div className="mb-1 flex items-center justify-between text-xs">
                  <span className="flex items-center gap-1.5 font-semibold">
                    <Icon size={14} style={{ color: SUBJECT_META[r.s].color }} />
                    {r.s}
                  </span>
                  <span className="font-bold tabular-nums">
                    {r.c}/{r.n} · {pct}%
                  </span>
                </div>
                <div className="h-2.5 overflow-hidden rounded-full bg-surface-2">
                  <motion.div className={`h-full rounded-full ${col}`} initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ delay: 0.1 + i * 0.05, duration: 0.7 }} />
                </div>
              </div>
            );
          })}
          <div className="flex gap-3 pt-1 text-[10px] font-semibold text-muted">
            <span>🟢 strong ≥ 70%</span>
            <span>🟡 40–69%</span>
            <span>🔴 weak &lt; 40%</span>
          </div>
        </div>

        {/* Review */}
        <SectionTitle>Case review</SectionTitle>
        <div className="no-scrollbar -mx-1 mb-3 flex gap-1.5 overflow-x-auto px-1">
          {(
            [
              ['all', `All ${answers.length}`],
              ['wrong', `Wrong ${wrong}`],
              ['skipped', `Skipped ${skipped}`],
              ['correct', `Correct ${correct}`],
            ] as [Filter, string][]
          ).map(([k, label]) => (
            <button
              key={k}
              onClick={() => setFilter(k)}
              className={`min-h-11 shrink-0 rounded-full px-4 text-xs font-bold ${filter === k ? 'bg-emerald-500 text-white' : 'bg-surface text-muted'}`}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="space-y-2">
          {filtered.map((a) => {
            const q = byId.get(a.questionId)!;
            const qi = answers.indexOf(a);
            const isOpen = open === a.questionId;
            const order = result.optionOrders?.[q.id] ?? [0, 1, 2, 3];
            const status = a.correct ? 'bg-emerald-500' : a.selected === null ? 'bg-slate-500' : 'bg-rose-500';
            return (
              <div key={a.questionId} className="overflow-hidden rounded-2xl border border-line bg-surface">
                <button onClick={() => setOpen(isOpen ? null : a.questionId)} className="flex min-h-14 w-full items-start gap-3 p-3 text-left">
                  <span className={`mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg text-xs font-extrabold text-white ${status}`}>{qi + 1}</span>
                  <span className="min-w-0 flex-1">
                    <span className="mb-1 flex flex-wrap gap-1">
                      <SubjectBadge subject={q.subject} size="xs" />
                      <DifficultyBadge d={q.difficulty} />
                    </span>
                    <span className={`block text-[13px] leading-snug ${isOpen ? '' : 'line-clamp-2'}`}>{q.vignette}</span>
                  </span>
                  <ChevronDown size={18} className={`mt-1 shrink-0 text-muted transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">
                      <div className="space-y-3 border-t border-line p-3">
                        <AnswerKey q={q} order={order} selected={a.selected} />
                        <p className="text-[11px] text-muted">
                          ⏱ {Math.round(a.timeMs / 1000)} s{a.usedLifelines.length ? ` · lifelines: ${a.usedLifelines.join(', ')}` : ''}
                        </p>
                        <TeachingBlock q={q} correct={a.correct} />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
          {filtered.length === 0 && <p className="py-6 text-center text-sm text-muted">Nothing here 🎉</p>}
        </div>
      </main>

      <footer className="grid grid-cols-2 gap-2 border-t border-line bg-bg/95 px-4 pb-5 pt-3 backdrop-blur">
        <motion.button
          whileTap={{ scale: 0.97 }}
          disabled={!retryIds.length}
          onClick={() => onStart({ ...result.config, count: retryIds.length, questionIds: retryIds })}
          className="flex min-h-14 items-center justify-center gap-2 rounded-2xl bg-rose-500 text-sm font-extrabold text-white disabled:opacity-40"
        >
          <RotateCcw size={18} /> Retry wrong ({retryIds.length})
        </motion.button>
        <motion.button whileTap={{ scale: 0.97 }} onClick={onNewQuiz} className="min-h-14 rounded-2xl bg-emerald-500 text-sm font-extrabold text-white">
          New quiz
        </motion.button>
      </footer>
    </div>
  );
}

function Metric({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-surface-2/70 px-3 py-2">
      <div className="flex items-center gap-1 text-muted">{icon}</div>
      <div className="text-lg font-extrabold tabular-nums">{value}</div>
      <div className="text-[10px] font-semibold text-muted">{label}</div>
    </div>
  );
}
