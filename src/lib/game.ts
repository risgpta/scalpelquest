import type { Difficulty, Question, QuizConfig, Subject } from '../types/quiz';

export const BASE_XP: Record<Difficulty, number> = {
  Moderate: 10,
  Hard: 15,
  'NEET-SS-Trap': 20,
};

export function speedBonus(timeMs: number): number {
  if (timeMs < 20_000) return 5;
  if (timeMs < 40_000) return 2;
  return 0;
}

/** Multiplier given the streak count INCLUDING the current correct answer. */
export function streakMultiplier(streak: number): number {
  if (streak >= 8) return 5;
  if (streak >= 5) return 3;
  if (streak >= 3) return 2;
  return 1;
}

export function streakLabel(streak: number): string | null {
  if (streak >= 8) return 'Chief Surgeon Mode';
  if (streak >= 5) return 'On Fire';
  if (streak >= 3) return 'Hot Hands';
  return null;
}

export function computeXP(q: Question, timeMs: number, streak: number, usedHelp: boolean): number {
  const base = BASE_XP[q.difficulty];
  const bonus = usedHelp ? 0 : speedBonus(timeMs);
  return (base + bonus) * streakMultiplier(streak);
}

export interface Rank {
  name: string;
  min: number;
  emoji: string;
}

export const RANKS: Rank[] = [
  { name: 'Intern', min: 0, emoji: '🩺' },
  { name: 'Junior Resident', min: 300, emoji: '🧤' },
  { name: 'Senior Resident', min: 1000, emoji: '🔪' },
  { name: 'Fellow', min: 2500, emoji: '🎓' },
  { name: 'Attending', min: 5000, emoji: '⭐' },
  { name: 'Chief of Surgery', min: 10000, emoji: '👑' },
];

export function getRank(xp: number) {
  let i = 0;
  while (i + 1 < RANKS.length && xp >= RANKS[i + 1].min) i++;
  const current = RANKS[i];
  const next = RANKS[i + 1] ?? null;
  const progress = next ? (xp - current.min) / (next.min - current.min) : 1;
  return { current, next, progress, index: i };
}

export function lifelineAllowance(count: number) {
  return {
    fifty: Math.max(1, Math.round(count / 10)),
    consult: Math.max(1, Math.round(count / 10)),
    freeze: Math.max(1, Math.floor(count / 20)),
  };
}

export function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * Pick questions for a quiz: subject-balanced round robin, favouring questions the
 * user has seen least, then shuffled into a final order.
 */
export function buildQuiz(
  pool: Question[],
  config: QuizConfig,
  seen: Record<string, { seen: number }>,
): Question[] {
  if (config.questionIds?.length) {
    const byId = new Map(pool.map((q) => [q.id, q]));
    return shuffle(config.questionIds.map((id) => byId.get(id)).filter((q): q is Question => !!q));
  }
  const eligible = config.subjects.length
    ? pool.filter((q) => config.subjects.includes(q.subject))
    : pool;
  const buckets = new Map<Subject, Question[]>();
  for (const q of shuffle(eligible)) {
    if (!buckets.has(q.subject)) buckets.set(q.subject, []);
    buckets.get(q.subject)!.push(q);
  }
  for (const list of buckets.values()) {
    list.sort((a, b) => (seen[a.id]?.seen ?? 0) - (seen[b.id]?.seen ?? 0));
  }
  const order = shuffle([...buckets.keys()]);
  const picked: Question[] = [];
  while (picked.length < config.count && order.some((s) => buckets.get(s)!.length)) {
    for (const s of order) {
      const next = buckets.get(s)!.shift();
      if (next) picked.push(next);
      if (picked.length >= config.count) break;
    }
  }
  return shuffle(picked);
}

export function formatClock(ms: number): string {
  const total = Math.max(0, Math.ceil(ms / 1000));
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export function todayKey(d = new Date()): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function haptic(pattern: number | number[]) {
  try {
    navigator.vibrate?.(pattern);
  } catch {
    /* unsupported */
  }
}

/** Validate an imported question; returns an error string or null. */
export function validateQuestion(raw: unknown, subjects: readonly string[]): string | null {
  if (!raw || typeof raw !== 'object') return 'not an object';
  const q = raw as Record<string, unknown>;
  const str = (k: string) => typeof q[k] === 'string' && (q[k] as string).trim().length > 0;
  if (!str('id')) return 'missing id';
  if (!str('subject') || !subjects.includes(q.subject as string)) return `invalid subject "${String(q.subject)}"`;
  if (!['Moderate', 'Hard', 'NEET-SS-Trap'].includes(q.difficulty as string)) return 'invalid difficulty';
  if (!str('vignette')) return 'missing vignette';
  if (!Array.isArray(q.options) || q.options.length !== 4 || !q.options.every((o) => typeof o === 'string'))
    return 'options must be 4 strings';
  if (![0, 1, 2, 3].includes(q.correctIndex as number)) return 'correctIndex must be 0–3';
  if (!str('hint')) return 'missing hint';
  if (!str('explanation')) return 'missing explanation';
  if (typeof q.diagramType !== 'string') return 'missing diagramType';
  const kb = q.knowledgeBrownie as Record<string, unknown> | undefined;
  if (!kb || typeof kb.title !== 'string' || typeof kb.pearl !== 'string') return 'missing knowledgeBrownie';
  return null;
}
