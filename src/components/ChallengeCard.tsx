import { useState } from 'react';
import { challenge } from '../data';

export default function ChallengeCard({ onPass }: { onPass: () => void }) {
  const [sel, setSel] = useState<string | null>(null);
  const checked = sel !== null;
  const correct = sel === challenge.answer;

  return (
    <section className="card p-5">
      <div className="flex items-center justify-between">
        <h2 className="m-0 text-16px font-700 text-ink">Check understanding</h2>
        <span className="text-12px text-faint">Step 3 of 4 · 1 question</span>
      </div>
      <p className="mt-2 text-14px text-ink">{challenge.prompt}</p>
      <pre className="codeblock">{challenge.code}</pre>
      <div className="mt-3 flex gap-2">
        {challenge.options.map((o) => (
          <button
            key={o.id}
            onClick={() => setSel(o.id)}
            className={
              sel === o.id
                ? 'flex-1 rounded-6px border border-ink bg-ink px-3 py-2 text-14px font-600 text-white'
                : 'flex-1 rounded-6px border border-line bg-card px-3 py-2 text-14px font-600 text-ink hover:border-lineDark'
            }
          >
            {o.label}
          </button>
        ))}
      </div>
      {checked && (
        <div
          className={
            correct
              ? 'mt-3 rounded-6px border border-line bg-okgreenbg p-3 text-13px text-ink'
              : 'mt-3 rounded-6px border border-line bg-gapbg p-3 text-13px text-ink'
          }
        >
          <span className="font-700">{correct ? 'Correct.' : 'Not quite.'}</span> {challenge.why}
        </div>
      )}
      <div className="mt-3 flex justify-end">
        <button className="btn-brand" disabled={!correct} onClick={onPass}>
          Mark learned · schedule review
        </button>
      </div>
    </section>
  );
}
