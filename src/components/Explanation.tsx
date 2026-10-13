import { useState } from 'react';
import { clsx } from 'clsx';
import { explainWithGroq, groqModel, usingLiveApi } from '../api';
import { explanationModes, explanations, rightCode, wrongCode, type ExplanationMode } from '../data';

export default function Explanation({
  mode,
  setMode,
  symptom,
}: {
  mode: ExplanationMode;
  setMode: (m: ExplanationMode) => void;
  symptom: string;
}) {
  const ex = explanations[mode];
  const [live, setLive] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function generate() {
    setLoading(true);
    setError(null);
    try {
      const text = await explainWithGroq(
        symptom,
        'State mutation — same reference, no re-render',
        mode,
      );
      setLive(text);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Request failed.');
    } finally {
      setLoading(false);
    }
  }

  function switchMode(m: ExplanationMode) {
    setMode(m);
    setLive(null);
    setError(null);
  }
  return (
    <section className="card p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="label">Diagnosis · 82% confidence</div>
          <h2 className="m-0 text-16px font-700 text-ink">State mutation — same reference, no re-render</h2>
        </div>
        <span className="rounded-full border border-line bg-gapbg px-2 py-0.5 text-11px font-700 text-gap">
          GAP · STATE
        </span>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        {explanationModes.map((m) => (
          <button
            key={m}
            onClick={() => switchMode(m)}
            className={clsx(
              'rounded-6px border px-3 py-1 text-13px font-600',
              mode === m
                ? 'border-brand-700 bg-brand-50 text-brand-800'
                : 'border-line bg-card text-muted hover:text-ink',
            )}
          >
            {m}
          </button>
        ))}
        {usingLiveApi && (
          <button className="btn-ghost ml-auto" onClick={generate} disabled={loading}>
            {loading ? 'Asking model…' : `Generate with ${groqModel}`}
          </button>
        )}
      </div>

      {error && (
        <div className="mt-3 rounded-6px border border-line bg-gapbg p-3 text-13px text-ink">
          <span className="font-700">Live request failed: </span>
          {error} Showing the built-in explanation instead.
        </div>
      )}

      {live ? (
        <p className="mt-4 whitespace-pre-line text-14px leading-6 text-ink">{live}</p>
      ) : (
        <>
          <h3 className="mb-1 mt-4 text-14px font-700 text-ink">{ex.title}</h3>
          <ul className="m-0 list-disc pl-5 text-14px leading-6 text-ink">
            {ex.body.map((b) => (
              <li key={b} className="mb-1">
                {b}
              </li>
            ))}
          </ul>
        </>
      )}

      <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
        <div>
          <div className="label">Wrong</div>
          <pre className="codeblock m-0">{wrongCode}</pre>
        </div>
        <div>
          <div className="label">Right</div>
          <pre className="codeblock m-0">{rightCode}</pre>
        </div>
      </div>

      <div className="mt-4 rounded-6px border border-line bg-paper p-3 text-13px leading-5 text-ink">
        <span className="font-700">Prevention: </span>
        never mutate state in place. Copy on write — <span className="mono">[...arr]</span>,{' '}
        <span className="mono">{'{...obj}'}</span>. Source: react.dev/learn/updating-objects-in-state.
      </div>
    </section>
  );
}
