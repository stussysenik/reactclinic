import { useState } from 'react';
import TopBar from './components/TopBar';
import SideNav, { type Tab } from './components/SideNav';
import Intake from './components/Intake';
import Diagnosing from './components/Diagnosing';
import Explanation from './components/Explanation';
import ChallengeCard from './components/ChallengeCard';
import ConceptMap from './components/ConceptMap';
import RightRail from './components/RightRail';
import ErrorLibrary from './components/ErrorLibrary';
import { diagQuestions, reviewQueue, type ExplanationMode } from './data';

type Phase = 'intake' | 'diagnosing' | 'result';

export default function App() {
  const [tab, setTab] = useState<Tab>('diagnose');
  const [phase, setPhase] = useState<Phase>('intake');
  const [symptom, setSymptom] = useState('');
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState<Record<string, string>>({});
  const [mode, setMode] = useState<ExplanationMode>('Diff');
  const [learned, setLearned] = useState(false);
  const [used, setUsed] = useState(3);

  function start(text: string) {
    setSymptom(text);
    setPhase('diagnosing');
    setStep(0);
    setPicked({});
    setLearned(false);
    setTab('diagnose');
  }

  function pick(q: string, opt: string) {
    const next = { ...picked, [q]: opt };
    setPicked(next);
    if (step < diagQuestions.length - 1) {
      setStep(step + 1);
    }
  }

  function finish() {
    setPhase('result');
    setUsed((u) => Math.min(u + 1, 5));
  }

  return (
    <div className="min-h-screen bg-paper text-ink">
      <TopBar used={used} quota={5} />
      <div className="mx-auto flex max-w-7xl items-start gap-0">
        <div className="hidden md:block">
          <SideNav tab={tab} setTab={setTab} />
        </div>
        <main className="min-w-0 flex-1 p-4 md:p-6">
          <div className="mb-4 flex gap-2 md:hidden">
            {(['diagnose', 'errors', 'concepts', 'review'] as Tab[]).map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={
                  tab === t
                    ? 'rounded-full bg-ink px-3 py-1 text-12px font-700 text-white'
                    : 'rounded-full border border-line bg-card px-3 py-1 text-12px font-600 text-muted'
                }
              >
                {t}
              </button>
            ))}
          </div>

          {tab === 'diagnose' && (
            <div className="flex flex-col gap-4 lg:flex-row">
              <div className="flex min-w-0 flex-1 flex-col gap-4">
                {phase === 'intake' && <Intake onStart={start} />}

                {phase !== 'intake' && (
                  <section className="card flex items-start justify-between gap-3 p-4">
                    <div className="min-w-0">
                      <div className="label">Current symptom</div>
                      <p className="m-0 truncate text-14px text-ink">{symptom}</p>
                    </div>
                    <button className="btn-ghost shrink-0" onClick={() => setPhase('intake')}>
                      Edit
                    </button>
                  </section>
                )}

                {phase === 'diagnosing' && (
                  <Diagnosing
                    step={step}
                    picked={picked}
                    onPick={pick}
                    onBack={() => setStep((s) => Math.max(0, s - 1))}
                    onFinish={finish}
                    onSkip={finish}
                  />
                )}

                {phase === 'result' && (
                  <>
                    <Explanation mode={mode} setMode={setMode} symptom={symptom} />
                    {!learned ? (
                      <ChallengeCard onPass={() => setLearned(true)} />
                    ) : (
                      <section className="card border-okgreen bg-okgreenbg p-4">
                        <div className="text-14px font-700 text-okgreen">
                          Verified — State marked learned.
                        </div>
                        <div className="text-13px text-ink">
                          Next review scheduled in 2 days. Concept map updated.
                        </div>
                        <div className="mt-2 flex gap-2">
                          <button className="btn-primary" onClick={() => setPhase('intake')}>
                            New diagnosis
                          </button>
                          <button className="btn-ghost" onClick={() => setTab('concepts')}>
                            Open concept map
                          </button>
                        </div>
                      </section>
                    )}
                  </>
                )}

                {phase === 'intake' && <ConceptMap compact />}
              </div>
              <RightRail />
            </div>
          )}

          {tab === 'errors' && <ErrorLibrary onUse={start} />}

          {tab === 'concepts' && <ConceptMap />}

          {tab === 'review' && (
            <section className="card p-5">
              <h2 className="m-0 text-16px font-700 text-ink">Spaced review</h2>
              <p className="mt-1 text-13px text-muted">
                SM-2 schedule · dummy queue. Passing a check pushes the next date out.
              </p>
              <table className="mt-3 w-full border-collapse text-14px">
                <thead>
                  <tr className="border-b border-line text-left text-12px uppercase tracking-wide text-muted">
                    <th className="py-2 pr-3 font-600">Concept</th>
                    <th className="py-2 pr-3 font-600">Due</th>
                    <th className="py-2 pr-3 font-600">Items</th>
                    <th className="py-2 font-600">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {reviewQueue.map((r) => (
                    <tr key={r.id} className="border-b border-line last:border-0">
                      <td className="py-2 pr-3 font-600 text-ink">{r.concept}</td>
                      <td className="py-2 pr-3 text-muted tabular-nums">{r.due}</td>
                      <td className="py-2 pr-3 tabular-nums text-ink">{r.items}</td>
                      <td className="py-2">
                        <button className="btn-ghost">Practice</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          )}

          <footer className="mt-6 border-t border-line pt-3 text-12px text-faint">
            ReactClinic MVP · Phase 1 dummy build · No data leaves the browser until an API key is set in
            .env.local · Sources: react.dev
          </footer>
        </main>
      </div>
    </div>
  );
}
