import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Check, Gamepad2, ShieldCheck, Timer } from 'lucide-react';
import { useMemo, useState } from 'react';
import { lifelineAllowance } from '../lib/game';
import { useProfile, useQuestionPool } from '../store/useProfile';
import { SUBJECTS } from '../types/quiz';
import type { GameMode, QuizConfig, Subject } from '../types/quiz';
import { Segmented, SectionTitle, SUBJECT_META } from '../components/ui';

const COUNTS = [10, 20, 30, 40] as const;
const MINUTES = [20, 25, 30, 35, 40] as const;

interface Props {
  preset?: Partial<QuizConfig>;
  onBack: () => void;
  onStart: (c: QuizConfig) => void;
}

export function QuizSetup({ preset, onBack, onStart }: Props) {
  const last = useProfile((s) => s.lastConfig);
  const setLast = useProfile((s) => s.setLastConfig);
  const pool = useQuestionPool();

  const [count, setCount] = useState<number>(preset?.count ?? last.count);
  const [minutes, setMinutes] = useState<number>(preset?.minutes ?? last.minutes);
  const [subjects, setSubjects] = useState<Subject[]>(preset?.subjects ?? last.subjects);
  const [mode, setMode] = useState<GameMode>(preset?.mode ?? last.mode);

  const available = useMemo(
    () => (subjects.length ? pool.filter((q) => subjects.includes(q.subject)).length : pool.length),
    [pool, subjects],
  );
  const effective = Math.min(count, available);
  const ll = lifelineAllowance(effective);

  const toggle = (s: Subject) => setSubjects((cur) => (cur.includes(s) ? cur.filter((x) => x !== s) : [...cur, s]));

  const start = () => {
    const cfg: QuizConfig = { count: effective, minutes, subjects, mode };
    setLast({ ...cfg, count });
    onStart(cfg);
  };

  return (
    <div className="flex h-full flex-col">
      <header className="flex items-center gap-3 px-4 pb-2 pt-4">
        <button aria-label="Back" onClick={onBack} className="grid h-12 w-12 place-items-center rounded-2xl bg-surface">
          <ArrowLeft size={20} />
        </button>
        <div>
          <h1 className="text-lg font-extrabold">Pre-op Setup</h1>
          <p className="text-[11px] font-semibold text-muted">Configure your case list</p>
        </div>
      </header>

      <main className="no-scrollbar flex-1 overflow-y-auto px-5 pb-4">
        <SectionTitle>Questions</SectionTitle>
        <Segmented options={COUNTS} value={count as (typeof COUNTS)[number]} onChange={setCount} />

        <SectionTitle right={<span className="flex items-center gap-1 text-xs font-bold text-emerald-500"><Timer size={14} />{minutes} min</span>}>
          Timer
        </SectionTitle>
        <div className="flex gap-1.5">
          {MINUTES.map((m) => (
            <button
              key={m}
              onClick={() => setMinutes(m)}
              className={`min-h-12 flex-1 rounded-2xl border text-sm font-bold transition-colors ${
                minutes === m ? 'border-emerald-500 bg-emerald-500/15 text-emerald-500' : 'border-line bg-surface text-muted'
              }`}
            >
              {m}
              <span className="block text-[9px] font-semibold opacity-70">min</span>
            </button>
          ))}
        </div>
        <p className="mt-1.5 text-[11px] text-muted">≈ {Math.round((minutes * 60) / Math.max(1, effective))} s per question</p>

        <SectionTitle>Subjects</SectionTitle>
        <button
          onClick={() => setSubjects([])}
          className={`mb-2 flex min-h-14 w-full items-center justify-between rounded-2xl border px-4 text-left ${
            subjects.length === 0 ? 'border-emerald-500 bg-emerald-500/10' : 'border-line bg-surface'
          }`}
        >
          <span>
            <span className="block text-sm font-bold">All 9 Subjects — Grand Mock</span>
            <span className="block text-[11px] text-muted">Balanced across every specialty</span>
          </span>
          {subjects.length === 0 && <Check className="text-emerald-500" />}
        </button>
        <div className="flex flex-wrap gap-2">
          {SUBJECTS.map((s) => {
            const on = subjects.includes(s);
            const m = SUBJECT_META[s];
            const Icon = m.icon;
            return (
              <motion.button
                key={s}
                whileTap={{ scale: 0.94 }}
                onClick={() => toggle(s)}
                className="flex min-h-12 items-center gap-1.5 rounded-full border px-3.5 text-[13px] font-semibold"
                style={on ? { borderColor: m.color, background: `${m.color}22`, color: m.color } : { borderColor: 'var(--line)' }}
              >
                <Icon size={15} />
                {s}
              </motion.button>
            );
          })}
        </div>
        {effective < count && (
          <p className="mt-2 rounded-xl bg-amber-500/10 px-3 py-2 text-xs font-semibold text-amber-500">
            Only {available} questions available for this selection — quiz will use {effective}. Import more in Settings.
          </p>
        )}

        <SectionTitle>Game mode</SectionTitle>
        <div className="space-y-2">
          <ModeCard
            active={mode === 'arcade'}
            onClick={() => setMode('arcade')}
            icon={<Gamepad2 size={22} />}
            title="Arcade / Learning"
            desc={`Instant feedback, diagrams & Knowledge Brownies. Lifelines: ${ll.fifty}× 50:50 · ${ll.consult}× Consult · ${ll.freeze}× Freeze.`}
            tag="Default"
          />
          <ModeCard
            active={mode === 'simulation'}
            onClick={() => setMode('simulation')}
            icon={<ShieldCheck size={22} />}
            title="NEET SS Simulation"
            desc="NBEMS marking +4 / −1 / 0. Strict timer, navigate & mark for review, no lifelines. Full review at the end."
            tag="Exam day"
          />
        </div>
      </main>

      <footer className="border-t border-line bg-bg/90 px-5 pb-5 pt-3 backdrop-blur">
        <motion.button
          whileTap={{ scale: 0.97 }}
          disabled={effective === 0}
          onClick={start}
          className="min-h-14 w-full rounded-2xl bg-emerald-500 text-base font-extrabold text-white shadow-lg shadow-emerald-500/25 disabled:opacity-40"
        >
          Start · {effective} Qs · {minutes} min
        </motion.button>
      </footer>
    </div>
  );
}

function ModeCard({
  active,
  onClick,
  icon,
  title,
  desc,
  tag,
}: {
  active: boolean;
  onClick: () => void;
  icon: ReactNode;
  title: string;
  desc: string;
  tag: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex w-full gap-3 rounded-2xl border p-4 text-left transition-colors ${active ? 'border-emerald-500 bg-emerald-500/10' : 'border-line bg-surface'}`}
    >
      <div className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${active ? 'bg-emerald-500 text-white' : 'bg-surface-2 text-muted'}`}>{icon}</div>
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <span className="text-sm font-bold">{title}</span>
          <span className="rounded-full bg-surface-2 px-2 py-0.5 text-[9px] font-bold uppercase text-muted">{tag}</span>
        </div>
        <p className="mt-0.5 text-xs leading-snug text-muted">{desc}</p>
      </div>
    </button>
  );
}
