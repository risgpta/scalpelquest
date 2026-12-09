import type { ReactNode } from 'react';
import { ArrowLeft, Database, FileJson, Moon, RotateCcw, Smartphone, Sun, Trash2, Upload } from 'lucide-react';
import { useRef, useState } from 'react';
import { Modal, SectionTitle } from '../components/ui';
import { QUESTIONS } from '../data/questions';
import { validateQuestion } from '../lib/game';
import { useProfile } from '../store/useProfile';
import { SUBJECTS } from '../types/quiz';
import type { Question } from '../types/quiz';

const SAMPLE: Question[] = [
  {
    id: 'my-q-001',
    subject: 'General Surgery',
    difficulty: 'Moderate',
    vignette: 'A 30-year-old man has a reducible swelling in the groin that... What is the next best step?',
    options: ['Option A', 'Option B', 'Option C', 'Option D'],
    correctIndex: 1,
    hint: 'One-line clinical nudge used by Consult Attending.',
    explanation: 'Why the correct option is right and why the distractors are traps.',
    diagramType: 'inguinal-lap',
    knowledgeBrownie: { title: 'Pearl title', pearl: 'High-yield exam pearl.', reference: 'Bailey & Love 28th Ed' },
  },
];

export function Settings({ onBack }: { onBack: () => void }) {
  const p = useProfile();
  const [importOpen, setImportOpen] = useState(false);
  const [resetOpen, setResetOpen] = useState(false);
  const [text, setText] = useState('');
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const runImport = (raw: string) => {
    try {
      const data = JSON.parse(raw);
      const list: unknown[] = Array.isArray(data) ? data : Array.isArray(data?.questions) ? data.questions : [data];
      const good: Question[] = [];
      const errors: string[] = [];
      list.forEach((item, i) => {
        const err = validateQuestion(item, SUBJECTS);
        if (err) errors.push(`#${i + 1}: ${err}`);
        else good.push(item as Question);
      });
      if (!good.length) {
        setMsg({ ok: false, text: `No valid questions. ${errors.slice(0, 3).join(' · ')}` });
        return;
      }
      const added = p.importQuestions(good);
      setMsg({
        ok: true,
        text: `Imported ${good.length} question${good.length > 1 ? 's' : ''} (${added} new).${errors.length ? ` Skipped ${errors.length}: ${errors.slice(0, 2).join(' · ')}` : ''}`,
      });
      setText('');
    } catch (e) {
      setMsg({ ok: false, text: `Invalid JSON — ${(e as Error).message}` });
    }
  };

  const onFile = async (f?: File) => {
    if (!f) return;
    const content = await f.text();
    setText(content);
    runImport(content);
  };

  return (
    <div className="flex h-full flex-col">
      <header className="flex items-center gap-3 px-4 pb-2 pt-4">
        <button aria-label="Back" onClick={onBack} className="grid h-12 w-12 place-items-center rounded-2xl bg-surface">
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-lg font-extrabold">Settings</h1>
      </header>
      <main className="no-scrollbar flex-1 overflow-y-auto px-5 pb-6">
        <SectionTitle>Appearance</SectionTitle>
        <Row
          icon={p.theme === 'dark' ? <Moon size={20} /> : <Sun size={20} />}
          title="Theme"
          sub={p.theme === 'dark' ? 'Scrub dark (monitor)' : 'OR light'}
          right={<Toggle on={p.theme === 'light'} onClick={p.toggleTheme} label="Light mode" />}
        />
        <Row icon={<Smartphone size={20} />} title="Haptics" sub="Vibrate on answers (supported devices)" right={<Toggle on={p.haptics} onClick={() => p.setHaptics(!p.haptics)} label="Haptics" />} />

        <SectionTitle>Question bank</SectionTitle>
        <Row
          icon={<Database size={20} />}
          title={`${QUESTIONS.length + p.customQuestions.length} questions`}
          sub={`${QUESTIONS.length} built-in · ${p.customQuestions.length} imported`}
        />
        <button onClick={() => { setMsg(null); setImportOpen(true); }} className="mt-2 flex min-h-14 w-full items-center justify-center gap-2 rounded-2xl bg-emerald-500 font-bold text-white">
          <FileJson size={20} /> Custom JSON import
        </button>
        {p.customQuestions.length > 0 && (
          <button onClick={p.clearCustom} className="mt-2 flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl border border-line text-sm font-bold text-rose-500">
            <Trash2 size={16} /> Remove imported questions
          </button>
        )}

        <SectionTitle>Progress</SectionTitle>
        <button onClick={() => setResetOpen(true)} className="flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl border border-rose-500/40 text-sm font-bold text-rose-500">
          <RotateCcw size={16} /> Reset XP, stats & history
        </button>

        <p className="mt-8 text-center text-[11px] leading-relaxed text-muted">
          ScalpelQuest is a study aid for NEET SS (Surgical Group). Content is summarised from standard texts and guidelines and may lag behind
          the latest editions — always verify with primary sources. Not for clinical decision-making.
        </p>
      </main>

      <Modal open={importOpen} onClose={() => setImportOpen(false)} title="Import questions">
        <p className="mb-2 text-xs text-muted">
          Paste a JSON array of questions (or {'{ "questions": [...] }'}), or upload a .json file. Subjects must match the 9 NEET SS
          specialties; diagramType may be any built-in diagram key, or anything else for a generic concept card.
        </p>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder='[ { "id": "...", "subject": "Urology", ... } ]'
          className="h-44 w-full rounded-2xl border border-line bg-surface-2 p-3 font-mono text-xs outline-none focus:border-emerald-500"
        />
        {msg && <p className={`mt-2 rounded-xl px-3 py-2 text-xs font-semibold ${msg.ok ? 'bg-emerald-500/15 text-emerald-500' : 'bg-rose-500/15 text-rose-500'}`}>{msg.text}</p>}
        <div className="mt-3 grid grid-cols-2 gap-2">
          <button onClick={() => setText(JSON.stringify(SAMPLE, null, 2))} className="min-h-12 rounded-2xl bg-surface-2 text-sm font-bold">
            Load template
          </button>
          <button onClick={() => fileRef.current?.click()} className="flex min-h-12 items-center justify-center gap-1.5 rounded-2xl bg-surface-2 text-sm font-bold">
            <Upload size={16} /> Upload file
          </button>
        </div>
        <input ref={fileRef} type="file" accept="application/json,.json" className="hidden" onChange={(e) => onFile(e.target.files?.[0])} />
        <button disabled={!text.trim()} onClick={() => runImport(text)} className="mt-2 min-h-12 w-full rounded-2xl bg-emerald-500 font-bold text-white disabled:opacity-40">
          Validate & import
        </button>
      </Modal>

      <Modal open={resetOpen} onClose={() => setResetOpen(false)} title="Reset progress?">
        <p className="mb-4 text-sm text-muted">XP, rank, streaks, specialty stats and report history will be cleared. Bookmarks are cleared too. Imported questions stay.</p>
        <div className="grid grid-cols-2 gap-2">
          <button onClick={() => setResetOpen(false)} className="min-h-12 rounded-2xl bg-surface-2 font-bold">
            Cancel
          </button>
          <button
            onClick={() => {
              p.resetProgress();
              setResetOpen(false);
            }}
            className="min-h-12 rounded-2xl bg-rose-500 font-bold text-white"
          >
            Reset
          </button>
        </div>
      </Modal>
    </div>
  );
}

function Row({ icon, title, sub, right }: { icon: ReactNode; title: string; sub: string; right?: ReactNode }) {
  return (
    <div className="mb-2 flex min-h-16 items-center gap-3 rounded-2xl border border-line bg-surface px-4 py-3">
      <div className="grid h-10 w-10 place-items-center rounded-xl bg-surface-2 text-emerald-500">{icon}</div>
      <div className="flex-1">
        <div className="text-sm font-bold">{title}</div>
        <div className="text-[11px] text-muted">{sub}</div>
      </div>
      {right}
    </div>
  );
}

function Toggle({ on, onClick, label }: { on: boolean; onClick: () => void; label: string }) {
  return (
    <button role="switch" aria-checked={on} aria-label={label} onClick={onClick} className="grid h-12 w-16 place-items-center">
      <span className={`relative h-8 w-14 rounded-full transition-colors ${on ? 'bg-emerald-500' : 'bg-surface-2'}`}>
        <span className={`absolute top-1 h-6 w-6 rounded-full bg-white shadow transition-all ${on ? 'left-7' : 'left-1'}`} />
      </span>
    </button>
  );
}
