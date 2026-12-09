export type Subject =
  | 'Pediatric Surgery'
  | 'Neurosurgery'
  | 'CTVS'
  | 'Plastic Surgery'
  | 'Urology'
  | 'Oncology'
  | 'Gastrosurgery'
  | 'General Surgery'
  | 'Trauma & Burns';

export const SUBJECTS: Subject[] = [
  'Pediatric Surgery',
  'Neurosurgery',
  'CTVS',
  'Plastic Surgery',
  'Urology',
  'Oncology',
  'Gastrosurgery',
  'General Surgery',
  'Trauma & Burns',
];

export type Difficulty = 'Moderate' | 'Hard' | 'NEET-SS-Trap';

export interface Question {
  id: string;
  subject: Subject;
  difficulty: Difficulty;
  vignette: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  hint: string; // Used by "Consult Attending" lifeline
  explanation: string; // Shown on wrong answer / review
  diagramType: string; // Maps to a custom inline SVG diagram component
  knowledgeBrownie: {
    title: string;
    pearl: string;
    reference?: string;
  };
}

export type GameMode = 'arcade' | 'simulation';

export interface QuizConfig {
  count: number; // setup offers 10 | 20 | 30 | 40
  minutes: number; // setup offers 20–40 in 5-min steps
  subjects: Subject[]; // empty = all
  mode: GameMode;
  /** Optional explicit question ids (used by "Retry wrong answers") */
  questionIds?: string[];
}

export interface AnswerRecord {
  questionId: string;
  selected: number | null; // null = skipped / timed out
  correct: boolean;
  timeMs: number;
  xp: number;
  usedLifelines: LifelineKind[];
}

export type LifelineKind = 'fifty' | 'consult' | 'freeze';

export interface QuizResult {
  id: string;
  date: number;
  config: QuizConfig;
  questionIds: string[];
  /** Displayed option order per question (original indices), for faithful review */
  optionOrders: Record<string, number[]>;
  answers: AnswerRecord[];
  neetScore: number;
  maxScore: number;
  xpEarned: number;
  bestStreak: number;
  timedOut: boolean;
}

export interface SubjectStat {
  attempted: number;
  correct: number;
}
