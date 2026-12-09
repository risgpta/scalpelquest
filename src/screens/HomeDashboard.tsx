import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { Bookmark, ChevronRight, Flame, Play, Settings, Target, Trophy, Zap } from 'lucide-react';
import { getRank } from '../lib/game';
import { useProfile, useQuestionPool } from '../store/useProfile';
import { SUBJECTS } from '../types/quiz';
import type { QuizConfig, Subject } from '../types/quiz';
import { ProgressRing, SectionTitle, SUBJECT_META } from '../components/ui';

interface Props {
  onSetup: (preset?: Partial<QuizConfig>) => void;
  onStart: (config: QuizConfig) => void;
  onOpenReport: (id: string) => void;
  onSettings: () => void;
}

export function HomeDashboard({ onSetup, onStart, onOpenReport, onSettings }: Props) {
  const p = useProfile();
  const pool = useQuestionPool();
  const rank = getRank(p.totalXP);

  const attemptedSubjects = SUBJECTS.filter((s) => p.subjectStats[s].attempted > 0);
  const weakest: Subject | null = attemptedSubjects.length
    ? attemptedSubjects.reduce((w, s) => {
        const acc = (x: Subject) => p.subjectStats[x].correct / p.subjectStats[x].attempted;
        return acc(s) < acc(w) ? s : w;
      })
    : null;
  const bookmarks = p.bookmarks.filter((id) => pool.some((q) => q.id === id));

  return (
    <div className="flex h-full flex-col">
      <header className="flex items-center justify-between px-5 pb-2 pt-5">
        <div className="flex items-center gap-2">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-500/15 text-xl">🔪</div>
          <div>
            <h1 className="text-lg font-extrabold leading-none tracking-tight">
              Scalpel<span className="text-emerald-500">Quest</span>
            </h1>
            <p className="text-[11px] font-semibold text-muted">NEET SS · Surgical Group</p>
          </div>
        </div>
        <button aria-label="Settings" onClick={onSettings} className="grid h-12 w-12 place-items-center rounded-2xl bg-surface">
          <Settings size={20} />
        </button>
      </header>

      <main className="no-scrollbar flex-1 overflow-y-auto px-5 pb-6">
        {/* Rank card */}
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative mt-2 overflow-hidden rounded-3xl border border-line bg-gradient-to-br from-emerald-500/20 via-surface to-surface p-5"
        >
          <div className="absolute -right-6 -top-6 text-8xl opacity-10">{rank.current.emoji}</div>
          <p className="text-[11px] font-bold uppercase tracking-widest text-muted">Surgical rank</p>
          <h2 className="mt-1 flex items-center gap-2 text-2xl font-extrabold">
            <span>{rank.current.emoji}</span> {rank.current.name}
          </h2>
          <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-surface-2">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-400"
              initial={{ width: 0 }}
              animate={{ width: `${rank.progress * 100}%` }}
              transition={{ duration: 1, ease: 'easeOut' }}
            />
          </div>
          <p className="mt-1.5 text-xs font-semibold text-muted">
            {rank.next ? `${p.totalXP.toLocaleString()} / ${rank.next.min.toLocaleString()} XP → ${rank.next.name}` : `${p.totalXP.toLocaleString()} XP · Top rank reached`}
          </p>
          <div className="mt-4 grid grid-cols-3 gap-2">
            <Stat icon={<Zap size={16} className="text-emerald-500" />} label="Total XP" value={p.totalXP.toLocaleString()} />
            <Stat icon={<Flame size={16} className="text-orange-500" />} label="Day streak" value={`${p.daily.count}`} />
            <Stat icon={<Trophy size={16} className="text-amber-500" />} label="Best combo" value={`${p.bestStreak}`} />
          </div>
        </motion.section>

        {/* Primary CTA */}
        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={() => onSetup()}
          className="mt-4 flex min-h-16 w-full items-center justify-between rounded-3xl bg-emerald-500 px-5 py-4 text-left text-white shadow-lg shadow-emerald-500/25"
        >
          <div>
            <div className="text-lg font-extrabold">Scrub In</div>
            <div className="text-xs font-semibold text-white/85">Configure a new quiz · {pool.length} questions in bank</div>
          </div>
          <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white/20">
            <Play size={22} fill="currentColor" />
          </div>
        </motion.button>

        <div className="mt-3 grid grid-cols-3 gap-2">
          <QuickAction
            emoji="⚡"
            title="Quick 10"
            sub="NEET SS mock"
            onClick={() => onStart({ count: 10, minutes: 20, subjects: [], mode: 'simulation' })}
          />
          <QuickAction
            emoji="🎯"
            title={weakest ? SUBJECT_META[weakest].short : 'Weak spot'}
            sub={weakest ? 'Drill weakest' : 'Play to unlock'}
            disabled={!weakest}
            onClick={() => weakest && onStart({ count: 10, minutes: 20, subjects: [weakest], mode: 'simulation' })}
          />
          <QuickAction
            emoji="🔖"
            title={`Saved (${bookmarks.length})`}
            sub="Bookmarks"
            disabled={!bookmarks.length}
            onClick={() => onStart({ count: bookmarks.length, minutes: 20, subjects: [], mode: 'simulation', questionIds: bookmarks })}
          />
        </div>

        {/* Mastery rings */}
        <SectionTitle right={<span className="text-[11px] font-semibold text-muted">tap to drill</span>}>Specialty mastery</SectionTitle>
        <div className="grid grid-cols-3 gap-2">
          {SUBJECTS.map((s, i) => {
            const st = p.subjectStats[s];
            const acc = st.attempted ? st.correct / st.attempted : 0;
            const m = SUBJECT_META[s];
            const Icon = m.icon;
            return (
              <motion.button
                key={s}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.03 * i }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onSetup({ subjects: [s] })}
                className="flex min-h-12 flex-col items-center rounded-2xl border border-line bg-surface px-1 py-3"
              >
                <ProgressRing value={acc} color={m.color} size={54}>
                  <Icon size={20} style={{ color: m.color }} />
                </ProgressRing>
                <span className="mt-1.5 text-[11px] font-bold">{m.short}</span>
                <span className="text-[10px] font-semibold text-muted">
                  {st.attempted ? `${Math.round(acc * 100)}% · ${st.attempted}Q` : 'not started'}
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* History */}
        <SectionTitle>Recent operative reports</SectionTitle>
        {p.history.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-line p-5 text-center text-sm text-muted">
            <Target className="mx-auto mb-2 text-emerald-500" />
            No cases logged yet. Your first operative report will appear here.
          </div>
        ) : (
          <div className="space-y-2">
            {p.history.slice(0, 4).map((r) => {
              const correct = r.answers.filter((a) => a.correct).length;
              return (
                <button
                  key={r.id}
                  onClick={() => onOpenReport(r.id)}
                  className="flex min-h-14 w-full items-center gap-3 rounded-2xl border border-line bg-surface px-4 py-3 text-left"
                >
                  <div
                    className={`grid h-10 w-10 place-items-center rounded-xl text-xs font-extrabold ${r.config.mode === 'simulation' ? 'bg-sky-500/15 text-sky-500' : 'bg-emerald-500/15 text-emerald-500'}`}
                  >
                    {r.config.mode === 'simulation' ? 'SIM' : 'ARC'}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-bold">
                      {r.neetScore} / {r.maxScore} <span className="font-semibold text-muted">· {correct}/{r.answers.length} correct</span>
                    </div>
                    <div className="truncate text-[11px] text-muted">
                      {new Date(r.date).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })} · +{r.xpEarned} XP
                    </div>
                  </div>
                  <ChevronRight size={18} className="text-muted" />
                </button>
              );
            })}
          </div>
        )}
        {bookmarks.length > 0 && (
          <p className="mt-4 flex items-center justify-center gap-1 text-[11px] text-muted">
            <Bookmark size={12} /> {bookmarks.length} bookmarked question{bookmarks.length > 1 ? 's' : ''}
          </p>
        )}
      </main>
    </div>
  );
}

function Stat({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-surface-2/70 px-3 py-2">
      <div className="flex items-center gap-1">{icon}<span className="text-base font-extrabold">{value}</span></div>
      <div className="text-[10px] font-semibold text-muted">{label}</div>
    </div>
  );
}

function QuickAction({
  emoji,
  title,
  sub,
  onClick,
  disabled,
}: {
  emoji: string;
  title: string;
  sub: string;
  onClick: () => void;
  disabled?: boolean;
}) {
  return (
    <motion.button
      whileTap={{ scale: disabled ? 1 : 0.95 }}
      onClick={onClick}
      disabled={disabled}
      className="flex min-h-20 flex-col items-start justify-between rounded-2xl border border-line bg-surface p-3 text-left disabled:opacity-50"
    >
      <span className="text-xl">{emoji}</span>
      <span>
        <span className="block truncate text-[13px] font-bold">{title}</span>
        <span className="block text-[10px] font-semibold text-muted">{sub}</span>
      </span>
    </motion.button>
  );
}
