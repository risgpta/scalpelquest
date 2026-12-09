import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { useMemo } from 'react';
import { QUESTIONS } from '../data/questions';
import { todayKey } from '../lib/game';
import { SUBJECTS } from '../types/quiz';
import type { Question, QuizConfig, QuizResult, Subject, SubjectStat } from '../types/quiz';

type QStat = { seen: number; correct: number; lastCorrect: boolean };

interface ProfileState {
  theme: 'dark' | 'light';
  haptics: boolean;
  totalXP: number;
  bestStreak: number;
  quizzesTaken: number;
  subjectStats: Record<Subject, SubjectStat>;
  questionStats: Record<string, QStat>;
  bookmarks: string[];
  history: QuizResult[];
  customQuestions: Question[];
  lastConfig: QuizConfig;
  daily: { count: number; lastDay: string };

  toggleTheme: () => void;
  setHaptics: (v: boolean) => void;
  toggleBookmark: (id: string) => void;
  setLastConfig: (c: QuizConfig) => void;
  recordResult: (r: QuizResult, questions: Question[]) => void;
  importQuestions: (qs: Question[]) => number;
  clearCustom: () => void;
  resetProgress: () => void;
}

const emptyStats = (): Record<Subject, SubjectStat> =>
  Object.fromEntries(SUBJECTS.map((s) => [s, { attempted: 0, correct: 0 }])) as Record<Subject, SubjectStat>;

const defaultConfig: QuizConfig = { count: 10, minutes: 20, subjects: [], mode: 'simulation' };

const initialProgress = {
  totalXP: 0,
  bestStreak: 0,
  quizzesTaken: 0,
  subjectStats: emptyStats(),
  questionStats: {} as Record<string, QStat>,
  bookmarks: [] as string[],
  history: [] as QuizResult[],
  daily: { count: 0, lastDay: '' },
};

export const useProfile = create<ProfileState>()(
  persist(
    (set, get) => ({
      theme: 'dark',
      haptics: true,
      customQuestions: [],
      lastConfig: defaultConfig,
      ...initialProgress,

      toggleTheme: () => set({ theme: get().theme === 'dark' ? 'light' : 'dark' }),
      setHaptics: (v) => set({ haptics: v }),
      toggleBookmark: (id) =>
        set((s) => ({
          bookmarks: s.bookmarks.includes(id) ? s.bookmarks.filter((b) => b !== id) : [...s.bookmarks, id],
        })),
      setLastConfig: (c) => set({ lastConfig: { ...c, questionIds: undefined } }),

      recordResult: (r, questions) =>
        set((s) => {
          const byId = new Map(questions.map((q) => [q.id, q]));
          const subjectStats = { ...s.subjectStats };
          const questionStats = { ...s.questionStats };
          for (const a of r.answers) {
            const q = byId.get(a.questionId);
            if (!q) continue;
            const prev = subjectStats[q.subject] ?? { attempted: 0, correct: 0 };
            subjectStats[q.subject] = { attempted: prev.attempted + 1, correct: prev.correct + (a.correct ? 1 : 0) };
            const qs = questionStats[q.id] ?? { seen: 0, correct: 0, lastCorrect: false };
            questionStats[q.id] = { seen: qs.seen + 1, correct: qs.correct + (a.correct ? 1 : 0), lastCorrect: a.correct };
          }
          const today = todayKey();
          const y = new Date();
          y.setDate(y.getDate() - 1);
          const daily =
            s.daily.lastDay === today
              ? s.daily
              : { count: s.daily.lastDay === todayKey(y) ? s.daily.count + 1 : 1, lastDay: today };
          return {
            totalXP: s.totalXP + r.xpEarned,
            bestStreak: Math.max(s.bestStreak, r.bestStreak),
            quizzesTaken: s.quizzesTaken + 1,
            subjectStats,
            questionStats,
            history: [r, ...s.history].slice(0, 25),
            daily,
          };
        }),

      importQuestions: (qs) => {
        const builtIn = new Set(QUESTIONS.map((q) => q.id));
        const map = new Map(get().customQuestions.map((q) => [q.id, q]));
        let added = 0;
        for (const q of qs) {
          const id = builtIn.has(q.id) ? `custom-${q.id}` : q.id;
          if (!map.has(id)) added++;
          map.set(id, { ...q, id });
        }
        set({ customQuestions: [...map.values()] });
        return added;
      },
      clearCustom: () => set({ customQuestions: [] }),
      resetProgress: () => set({ ...initialProgress, subjectStats: emptyStats() }),
    }),
    {
      name: 'scalpelquest-v1',
      version: 1,
      merge: (persisted, current) => {
        const p = (persisted ?? {}) as Partial<ProfileState>;
        return { ...current, ...p, subjectStats: { ...emptyStats(), ...(p.subjectStats ?? {}) } };
      },
    },
  ),
);

/** Built-in + imported questions. */
export function useQuestionPool(): Question[] {
  const custom = useProfile((s) => s.customQuestions);
  return useMemo(() => [...QUESTIONS, ...custom], [custom]);
}
