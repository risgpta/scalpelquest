import type { ReactNode } from 'react';
import { AnimatePresence, motion, useAnimationControls } from 'framer-motion';
import {
  Bookmark,
  BookmarkCheck,
  ChevronLeft,
  ChevronRight,
  Divide,
  Flag,
  Flame,
  Grid3x3,
  Snowflake,
  Stethoscope,
  Timer,
  X,
  Zap,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { FeedbackSheet } from '../components/Feedback';
import { DifficultyBadge, Modal, SubjectBadge } from '../components/ui';
import {
  buildQuiz,
  computeXP,
  formatClock,
  haptic,
  lifelineAllowance,
  shuffle,
  streakLabel,
  streakMultiplier,
} from '../lib/game';
import { useProfile, useQuestionPool } from '../store/useProfile';
import type { AnswerRecord, LifelineKind, QuizConfig, QuizResult } from '../types/quiz';

const LETTERS = ['A', 'B', 'C', 'D'];
const FREEZE_MS = 30_000;

interface Props {
  config: QuizConfig;
  onExit: () => void;
  onFinish: (r: QuizResult) => void;
}

export function QuizArena({ config, onExit, onFinish }: Props) {
  const pool = useQuestionPool();
  const qStats = useProfile((s) => s.questionStats);
  const bookmarks = useProfile((s) => s.bookmarks);
  const toggleBookmark = useProfile((s) => s.toggleBookmark);
  const hapticsOn = useProfile((s) => s.haptics);
  const sim = config.mode === 'simulation';

  // Fixed for the lifetime of this quiz
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const questions = useMemo(() => buildQuiz(pool, config, qStats), []);
  const orders = useMemo(() => questions.map(() => shuffle([0, 1, 2, 3])), [questions]);
  const n = questions.length;

  const [idx, setIdx] = useState(0);
  const [selections, setSelections] = useState<(number | null)[]>(() => Array(n).fill(null));
  const [locked, setLocked] = useState<boolean[]>(() => Array(n).fill(false));
  const [marked, setMarked] = useState<boolean[]>(() => Array(n).fill(false));
  const [xpPer, setXpPer] = useState<number[]>(() => Array(n).fill(0));
  const [help, setHelp] = useState<LifelineKind[][]>(() => questions.map(() => []));
  const [eliminated, setEliminated] = useState<Record<number, number[]>>({});
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [lifelines, setLifelines] = useState(() => lifelineAllowance(n));
  const [phase, setPhase] = useState<'question' | 'feedback'>('question');
  const [modal, setModal] = useState<null | 'exit' | 'submit' | 'palette'>(null);
  const [toast, setToast] = useState<{ text: string; key: number } | null>(null);
  const [xpPop, setXpPop] = useState<{ amount: number; key: number } | null>(null);

  // timer (refs mutate every tick; `tick` forces re-render)
  const remaining = useRef(config.minutes * 60_000);
  const frozen = useRef(0);
  const times = useRef<number[]>(Array(n).fill(0));
  const last = useRef(performance.now());
  const finished = useRef(false);
  const [, setTick] = useState(0);
  const controls = useAnimationControls();

  const q = questions[idx];
  const order = orders[idx];
  const xpTotal = xpPer.reduce((a, b) => a + b, 0);
  const paused = (!sim && (phase === 'feedback' || modal !== null)) || finished.current;

  const finish = useCallback(
    (timedOut: boolean) => {
      if (finished.current) return;
      finished.current = true;
      let s = 0,
        best = sim ? 0 : bestStreak;
      const answers: AnswerRecord[] = questions.map((qq, i) => {
        const sel = selections[i];
        const correct = sel !== null && sel === qq.correctIndex;
        let xp = xpPer[i];
        if (sim) {
          s = correct ? s + 1 : 0;
          best = Math.max(best, s);
          xp = correct ? computeXP(qq, times.current[i], s, false) : 0;
        }
        return { questionId: qq.id, selected: sel, correct, timeMs: Math.round(times.current[i]), xp, usedLifelines: help[i] };
      });
      const neetScore = answers.reduce((acc, a) => acc + (a.correct ? 4 : a.selected === null ? 0 : -1), 0);
      onFinish({
        id: Date.now().toString(36),
        date: Date.now(),
        config,
        questionIds: questions.map((x) => x.id),
        optionOrders: Object.fromEntries(questions.map((x, i) => [x.id, orders[i]])),
        answers,
        neetScore,
        maxScore: n * 4,
        xpEarned: answers.reduce((a, b) => a + b.xp, 0),
        bestStreak: best,
        timedOut,
      });
    },
    [bestStreak, config, help, n, onFinish, orders, questions, selections, sim, xpPer],
  );

  const finishRef = useRef(finish);
  finishRef.current = finish;

  useEffect(() => {
    last.current = performance.now();
    const id = window.setInterval(() => {
      const now = performance.now();
      const dt = now - last.current;
      last.current = now;
      if (paused) return;
      times.current[idx] += dt;
      if (frozen.current > 0) frozen.current = Math.max(0, frozen.current - dt);
      else remaining.current -= dt;
      if (remaining.current <= 0) {
        remaining.current = 0;
        finishRef.current(true);
      }
      setTick((t) => t + 1);
    }, 200);
    return () => window.clearInterval(id);
  }, [paused, idx]);

  const showToast = (text: string) => setToast({ text, key: Date.now() });
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 1400);
    return () => clearTimeout(t);
  }, [toast]);

  /* ───────── arcade actions ───────── */
  const answerArcade = (orig: number | null) => {
    if (locked[idx]) return;
    const correct = orig !== null && orig === q.correctIndex;
    const ns = correct ? streak + 1 : 0;
    const usedHelp = help[idx].some((h) => h === 'fifty' || h === 'consult');
    const xp = correct ? computeXP(q, times.current[idx], ns, usedHelp) : 0;
    setSelections((a) => a.map((v, i) => (i === idx ? orig : v)));
    setLocked((a) => a.map((v, i) => (i === idx ? true : v)));
    setXpPer((a) => a.map((v, i) => (i === idx ? xp : v)));
    setStreak(ns);
    setBestStreak((b) => Math.max(b, ns));
    if (correct) {
      setXpPop({ amount: xp, key: Date.now() });
      if (hapticsOn) haptic(15);
      if ([3, 5, 8].includes(ns)) showToast(`🔥 ${streakMultiplier(ns)}x · ${streakLabel(ns)}!`);
      setTimeout(() => setPhase('feedback'), 450);
    } else {
      if (hapticsOn) haptic([40, 40, 40]);
      controls.start({ x: [0, -12, 12, -9, 9, -4, 4, 0], transition: { duration: 0.45 } });
      setTimeout(() => setPhase('feedback'), orig === null ? 0 : 650);
    }
  };

  const nextArcade = () => {
    if (idx + 1 >= n) {
      finish(false);
      return;
    }
    setPhase('question');
    setIdx((i) => i + 1);
  };

  const useFifty = () => {
    if (lifelines.fifty <= 0 || locked[idx] || eliminated[idx]) return;
    const wrong = shuffle([0, 1, 2, 3].filter((o) => o !== q.correctIndex)).slice(0, 2);
    setEliminated((e) => ({ ...e, [idx]: wrong }));
    setLifelines((l) => ({ ...l, fifty: l.fifty - 1 }));
    setHelp((h) => h.map((v, i) => (i === idx ? [...v, 'fifty'] : v)));
  };
  const useConsult = () => {
    if (lifelines.consult <= 0 || locked[idx] || help[idx].includes('consult')) return;
    setLifelines((l) => ({ ...l, consult: l.consult - 1 }));
    setHelp((h) => h.map((v, i) => (i === idx ? [...v, 'consult'] : v)));
  };
  const useFreeze = () => {
    if (lifelines.freeze <= 0 || frozen.current > 0) return;
    frozen.current = FREEZE_MS;
    setLifelines((l) => ({ ...l, freeze: l.freeze - 1 }));
    setHelp((h) => h.map((v, i) => (i === idx ? [...v, 'freeze'] : v)));
    showToast('❄️ Clock frozen for 30 s');
  };

  /* ───────── simulation actions ───────── */
  const selectSim = (orig: number) => setSelections((a) => a.map((v, i) => (i === idx ? (v === orig ? null : orig) : v)));
  const go = (i: number) => {
    if (i < 0 || i >= n) return;
    setIdx(i);
    setModal(null);
  };

  const onOption = (orig: number) => (sim ? selectSim(orig) : answerArcade(orig));

  const answeredCount = selections.filter((s) => s !== null).length;
  const rem = remaining.current;
  const isFrozen = frozen.current > 0;
  const clockTone = isFrozen
    ? 'bg-sky-500/15 text-sky-500'
    : rem < 60_000
      ? 'bg-rose-500 text-white animate-pulse'
      : rem < 300_000
        ? 'bg-amber-500/20 text-amber-500'
        : 'bg-surface text-ink';
  const mult = streakMultiplier(streak);
  const bookmarked = q ? bookmarks.includes(q.id) : false;

  if (!q) {
    return (
      <div className="grid h-full place-items-center p-6 text-center">
        <div>
          <p className="mb-4 text-muted">No questions match this configuration.</p>
          <button onClick={onExit} className="min-h-12 rounded-2xl bg-emerald-500 px-6 font-bold text-white">
            Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-full flex-col">
      {/* ───────── HUD ───────── */}
      <header className="px-4 pb-2 pt-4">
        <div className="flex items-center gap-2">
          <button aria-label="Exit quiz" onClick={() => setModal('exit')} className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-surface">
            <X size={20} />
          </button>
          <div className="flex-1">
            <div className="mb-1 flex justify-between text-[11px] font-bold text-muted">
              <span>
                Case {idx + 1}/{n}
              </span>
              <span>{sim ? `${answeredCount} answered` : `${xpTotal} XP`}</span>
            </div>
            <div className="h-2.5 overflow-hidden rounded-full bg-surface-2">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-400"
                animate={{ width: `${((sim ? idx + 1 : locked.filter(Boolean).length) / n) * 100}%` }}
                transition={{ type: 'spring', stiffness: 120, damping: 20 }}
              />
            </div>
          </div>
          <div className={`flex min-h-12 shrink-0 items-center gap-1 rounded-2xl px-3 font-mono text-sm font-bold tabular-nums ${clockTone}`}>
            {isFrozen ? <Snowflake size={15} /> : <Timer size={15} />}
            {isFrozen ? `${Math.ceil(frozen.current / 1000)}s` : formatClock(rem)}
          </div>
        </div>
        {!sim && (
          <div className="mt-2 flex items-center gap-2">
            <motion.div
              key={streak}
              initial={{ scale: streak ? 1.35 : 1 }}
              animate={{ scale: 1 }}
              className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-extrabold ${
                streak >= 5 ? 'bg-orange-500 text-white' : streak >= 3 ? 'bg-orange-500/20 text-orange-500' : 'bg-surface text-muted'
              }`}
            >
              <Flame size={14} fill={streak >= 3 ? 'currentColor' : 'none'} /> {streak}
              {mult > 1 && <span className="ml-0.5">· {mult}x</span>}
            </motion.div>
            {streak >= 8 && <span className="text-[11px] font-extrabold text-orange-500">CHIEF SURGEON MODE</span>}
            <AnimatePresence>
              {xpPop && (
                <motion.span
                  key={xpPop.key}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: -4 }}
                  exit={{ opacity: 0, y: -16 }}
                  onAnimationComplete={() => setTimeout(() => setXpPop(null), 500)}
                  className="flex items-center gap-0.5 text-xs font-extrabold text-emerald-500"
                >
                  <Zap size={13} fill="currentColor" />+{xpPop.amount} XP
                </motion.span>
              )}
            </AnimatePresence>
          </div>
        )}
      </header>

      {/* ───────── Question ───────── */}
      <main className="no-scrollbar flex-1 overflow-y-auto px-4 pb-4">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.22 }}
          >
            <article className="rounded-3xl border border-line bg-surface p-4">
              <div className="mb-3 flex flex-wrap items-center gap-1.5">
                <SubjectBadge subject={q.subject} size="xs" />
                <DifficultyBadge d={q.difficulty} />
                <button
                  aria-label={bookmarked ? 'Remove bookmark' : 'Bookmark question'}
                  onClick={() => toggleBookmark(q.id)}
                  className={`ml-auto grid h-10 w-10 place-items-center rounded-xl ${bookmarked ? 'text-amber-500' : 'text-muted'}`}
                >
                  {bookmarked ? <BookmarkCheck size={20} /> : <Bookmark size={20} />}
                </button>
              </div>
              <p className="text-[15px] leading-relaxed">{q.vignette}</p>
            </article>

            {help[idx].includes('consult') && (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-3 flex gap-2 rounded-2xl border border-sky-500/40 bg-sky-500/10 p-3 text-sm"
              >
                <Stethoscope size={18} className="mt-0.5 shrink-0 text-sky-500" />
                <span>
                  <b className="text-sky-500">Attending: </b>
                  {q.hint}
                </span>
              </motion.div>
            )}

            <motion.div animate={controls} className="mt-3 space-y-2">
              {order.map((orig, pos) => {
                const isSel = selections[idx] === orig;
                const isCorrect = orig === q.correctIndex;
                const elim = eliminated[idx]?.includes(orig);
                const reveal = !sim && locked[idx];
                let cls = 'border-line bg-surface';
                let badge = 'bg-surface-2 text-muted';
                if (sim && isSel) {
                  cls = 'border-sky-500 bg-sky-500/10';
                  badge = 'bg-sky-500 text-white';
                }
                if (reveal && isCorrect) {
                  cls = 'border-emerald-500 bg-emerald-500/15';
                  badge = 'bg-emerald-500 text-white';
                } else if (reveal && isSel) {
                  cls = 'border-rose-500 bg-rose-500/15';
                  badge = 'bg-rose-500 text-white';
                } else if (reveal) cls += ' opacity-50';
                return (
                  <motion.button
                    key={orig}
                    whileTap={{ scale: reveal || elim ? 1 : 0.98 }}
                    disabled={elim || reveal}
                    onClick={() => onOption(orig)}
                    className={`flex min-h-14 w-full items-center gap-3 rounded-2xl border-2 px-3 py-2.5 text-left text-[14px] leading-snug transition-colors ${cls} ${
                      elim ? 'opacity-25 line-through' : ''
                    }`}
                  >
                    <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg text-sm font-extrabold ${badge}`}>{LETTERS[pos]}</span>
                    <span className="flex-1">{q.options[orig]}</span>
                  </motion.button>
                );
              })}
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </main>

      {/* ───────── Thumb-zone action bar ───────── */}
      <footer className="border-t border-line bg-bg/95 px-3 pb-4 pt-2.5 backdrop-blur">
        {sim ? (
          <div className="grid grid-cols-[48px_1fr_48px_1.4fr] gap-2">
            <button aria-label="Previous question" disabled={idx === 0} onClick={() => go(idx - 1)} className="grid min-h-12 place-items-center rounded-2xl bg-surface disabled:opacity-40">
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={() => setMarked((m) => m.map((v, i) => (i === idx ? !v : v)))}
              className={`flex min-h-12 items-center justify-center gap-1.5 rounded-2xl text-sm font-bold ${marked[idx] ? 'bg-violet-500 text-white' : 'bg-surface'}`}
            >
              <Flag size={16} /> {marked[idx] ? 'Marked' : 'Mark'}
            </button>
            <button aria-label="Question palette" onClick={() => setModal('palette')} className="grid min-h-12 place-items-center rounded-2xl bg-surface">
              <Grid3x3 size={20} />
            </button>
            {idx + 1 < n ? (
              <button onClick={() => go(idx + 1)} className="flex min-h-12 items-center justify-center gap-1 rounded-2xl bg-emerald-500 text-sm font-extrabold text-white">
                {selections[idx] === null ? 'Skip' : 'Save & Next'} <ChevronRight size={18} />
              </button>
            ) : (
              <button onClick={() => setModal('submit')} className="min-h-12 rounded-2xl bg-emerald-500 text-sm font-extrabold text-white">
                Submit
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-4 gap-2">
            <Lifeline icon={<Divide size={18} />} label="50:50" count={lifelines.fifty} disabled={lifelines.fifty <= 0 || locked[idx] || !!eliminated[idx]} onClick={useFifty} />
            <Lifeline
              icon={<Stethoscope size={18} />}
              label="Consult"
              count={lifelines.consult}
              disabled={lifelines.consult <= 0 || locked[idx] || help[idx].includes('consult')}
              onClick={useConsult}
            />
            <Lifeline icon={<Snowflake size={18} />} label="Freeze" count={lifelines.freeze} disabled={lifelines.freeze <= 0 || isFrozen} onClick={useFreeze} />
            <button
              onClick={() => answerArcade(null)}
              disabled={locked[idx]}
              className="flex min-h-14 flex-col items-center justify-center rounded-2xl bg-surface text-[11px] font-bold text-muted disabled:opacity-40"
            >
              <ChevronRight size={18} />
              Skip
            </button>
          </div>
        )}
      </footer>

      {/* ───────── Overlays ───────── */}
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.key}
            initial={{ opacity: 0, scale: 0.6, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="pointer-events-none absolute inset-x-0 top-1/3 z-50 mx-auto w-fit rounded-3xl bg-orange-500 px-6 py-4 text-center text-lg font-extrabold text-white shadow-2xl shadow-orange-500/40"
          >
            {toast.text}
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {!sim && phase === 'feedback' && (
          <FeedbackSheet
            key={`fb-${idx}`}
            q={q}
            order={order}
            selected={selections[idx]}
            xp={xpPer[idx]}
            streak={streak}
            isLast={idx + 1 >= n}
            bookmarked={bookmarked}
            onBookmark={() => toggleBookmark(q.id)}
            onNext={nextArcade}
          />
        )}
      </AnimatePresence>

      <Modal open={modal === 'exit'} onClose={() => setModal(null)} title="Leave the OR?">
        <p className="mb-4 text-sm text-muted">This case won't be saved and no XP will be awarded.</p>
        <div className="grid grid-cols-2 gap-2">
          <button onClick={() => setModal(null)} className="min-h-12 rounded-2xl bg-surface-2 font-bold">
            Keep operating
          </button>
          <button onClick={onExit} className="min-h-12 rounded-2xl bg-rose-500 font-bold text-white">
            Exit
          </button>
        </div>
        {answeredCount > 0 && (
          <button onClick={() => finish(false)} className="mt-2 min-h-12 w-full rounded-2xl border border-line text-sm font-bold">
            Submit now & see report
          </button>
        )}
      </Modal>

      <Modal open={modal === 'submit'} onClose={() => setModal(null)} title="Submit answer sheet?">
        <div className="mb-4 grid grid-cols-3 gap-2 text-center">
          <Count label="Answered" value={answeredCount} tone="text-emerald-500" />
          <Count label="Unanswered" value={n - answeredCount} tone="text-muted" />
          <Count label="Marked" value={marked.filter(Boolean).length} tone="text-violet-400" />
        </div>
        <div className="grid grid-cols-2 gap-2">
          <button onClick={() => setModal('palette')} className="min-h-12 rounded-2xl bg-surface-2 font-bold">
            Review
          </button>
          <button onClick={() => finish(false)} className="min-h-12 rounded-2xl bg-emerald-500 font-bold text-white">
            Submit
          </button>
        </div>
      </Modal>

      <Modal open={modal === 'palette'} onClose={() => setModal(null)} title="Question palette">
        <div className="mb-3 flex flex-wrap gap-3 text-[11px] font-semibold text-muted">
          <Legend cls="bg-emerald-500" label="Answered" />
          <Legend cls="bg-violet-500" label="Marked" />
          <Legend cls="bg-surface-2" label="Not answered" />
        </div>
        <div className="grid grid-cols-5 gap-2">
          {questions.map((_, i) => (
            <button
              key={i}
              onClick={() => go(i)}
              className={`relative min-h-12 rounded-xl text-sm font-bold ${
                marked[i] ? 'bg-violet-500 text-white' : selections[i] !== null ? 'bg-emerald-500 text-white' : 'bg-surface-2'
              } ${i === idx ? 'ring-2 ring-sky-400 ring-offset-2 ring-offset-[var(--surface)]' : ''}`}
            >
              {i + 1}
              {marked[i] && selections[i] !== null && <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-emerald-300" />}
            </button>
          ))}
        </div>
        <button onClick={() => setModal('submit')} className="mt-4 min-h-12 w-full rounded-2xl bg-emerald-500 font-bold text-white">
          Submit answer sheet
        </button>
      </Modal>
    </div>
  );
}

function Lifeline({ icon, label, count, disabled, onClick }: { icon: ReactNode; label: string; count: number; disabled: boolean; onClick: () => void }) {
  return (
    <motion.button
      whileTap={{ scale: disabled ? 1 : 0.92 }}
      disabled={disabled}
      onClick={onClick}
      className="relative flex min-h-14 flex-col items-center justify-center rounded-2xl border border-line bg-surface text-[11px] font-bold disabled:opacity-35"
    >
      {icon}
      {label}
      <span className="absolute right-1.5 top-1.5 grid h-4 min-w-4 place-items-center rounded-full bg-emerald-500 px-1 text-[9px] font-extrabold text-white">{count}</span>
    </motion.button>
  );
}

function Count({ label, value, tone }: { label: string; value: number; tone: string }) {
  return (
    <div className="rounded-2xl bg-surface-2 py-3">
      <div className={`text-2xl font-extrabold ${tone}`}>{value}</div>
      <div className="text-[10px] font-semibold text-muted">{label}</div>
    </div>
  );
}

function Legend({ cls, label }: { cls: string; label: string }) {
  return (
    <span className="flex items-center gap-1">
      <span className={`h-3 w-3 rounded ${cls}`} /> {label}
    </span>
  );
}
