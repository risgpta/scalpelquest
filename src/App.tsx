import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { HomeDashboard } from './screens/HomeDashboard';
import { OperativeReport } from './screens/OperativeReport';
import { QuizArena } from './screens/QuizArena';
import { QuizSetup } from './screens/QuizSetup';
import { Settings } from './screens/Settings';
import { DiagramGallery } from './screens/DiagramGallery';
import { useProfile, useQuestionPool } from './store/useProfile';
import type { QuizConfig, QuizResult } from './types/quiz';

type Screen =
  | { name: 'home' }
  | { name: 'setup'; preset?: Partial<QuizConfig> }
  | { name: 'quiz'; config: QuizConfig; key: number }
  | { name: 'report'; result: QuizResult; xpBefore?: number }
  | { name: 'settings' };

export default function App() {
  const theme = useProfile((s) => s.theme);
  const history = useProfile((s) => s.history);
  const recordResult = useProfile((s) => s.recordResult);
  const pool = useQuestionPool();
  const [screen, setScreen] = useState<Screen>({ name: 'home' });

  useEffect(() => {
    document.documentElement.classList.toggle('light', theme === 'light');
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'light' ? '#F1F5F9' : '#0F172A');
  }, [theme]);

  const start = (config: QuizConfig) =>
    setScreen({ name: 'quiz', config: { ...config, mode: 'simulation' }, key: Date.now() });

  const finish = (r: QuizResult) => {
    const xpBefore = useProfile.getState().totalXP;
    recordResult(r, pool);
    setScreen({ name: 'report', result: r, xpBefore });
  };

  const key = screen.name === 'quiz' ? `quiz-${screen.key}` : screen.name === 'report' ? `report-${screen.result.id}` : screen.name;

  return (
    <div className="flex h-[100dvh] w-full items-center justify-center bg-frame md:p-6">
      <div className="relative h-full w-full max-w-[430px] overflow-hidden bg-bg text-ink md:h-[min(920px,100%)] md:rounded-[40px] md:border-[10px] md:border-slate-800 md:shadow-2xl">
        {window.location.hash === '#diagrams' ? <DiagramGallery /> : (
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={key}
            className="absolute inset-0"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {screen.name === 'home' && (
              <HomeDashboard
                onSetup={(preset) => setScreen({ name: 'setup', preset })}
                onStart={start}
                onOpenReport={(id) => {
                  const r = history.find((h) => h.id === id);
                  if (r) setScreen({ name: 'report', result: r });
                }}
                onSettings={() => setScreen({ name: 'settings' })}
              />
            )}
            {screen.name === 'setup' && <QuizSetup preset={screen.preset} onBack={() => setScreen({ name: 'home' })} onStart={start} />}
            {screen.name === 'quiz' && <QuizArena config={screen.config} onExit={() => setScreen({ name: 'home' })} onFinish={finish} />}
            {screen.name === 'report' && (
              <OperativeReport
                result={screen.result}
                xpBefore={screen.xpBefore}
                onHome={() => setScreen({ name: 'home' })}
                onNewQuiz={() => setScreen({ name: 'setup' })}
                onStart={start}
              />
            )}
            {screen.name === 'settings' && <Settings onBack={() => setScreen({ name: 'home' })} />}
          </motion.div>
        </AnimatePresence>
        )}
      </div>
    </div>
  );
}
