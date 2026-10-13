import { useState } from 'react';
import { clsx } from 'clsx';

type InputKind = 'error' | 'expected' | 'code' | 'question';

const kinds: { id: InputKind; label: string }[] = [
  { id: 'error', label: 'Error message' },
  { id: 'expected', label: 'Expected vs. actual' },
  { id: 'code', label: 'Code snippet' },
  { id: 'question', label: 'Concept question' },
];

const placeholders: Record<InputKind, string> = {
  error: "e.g. TypeError: Cannot read properties of undefined (reading 'map')",
  expected: 'e.g. Expected list to update after add(). Actual: nothing re-renders.',
  code: 'e.g. items.push(x); setItems(items); // list never updates',
  question: 'e.g. Why does useEffect run twice in development?',
};

export default function Intake({ onStart }: { onStart: (text: string) => void }) {
  const [kind, setKind] = useState<InputKind>('expected');
  const [text, setText] = useState(
    'My list component does not re-render when I add an item. I call setItems but the UI stays the same.',
  );

  return (
    <section className="card p-5">
      <div className="flex items-center justify-between">
        <h2 className="m-0 text-16px font-700 text-ink">Describe the symptom</h2>
        <span className="text-12px text-faint">Step 1 of 4</span>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {kinds.map((k) => (
          <button
            key={k.id}
            onClick={() => setKind(k.id)}
            className={clsx(
              'rounded-full border px-3 py-1 text-13px font-600',
              kind === k.id
                ? 'border-ink bg-ink text-white'
                : 'border-line bg-card text-muted hover:border-lineDark hover:text-ink',
            )}
          >
            {k.label}
          </button>
        ))}
      </div>
      <textarea
        className="input mt-3 min-h-24"
        rows={4}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder={placeholders[kind]}
      />
      <div className="mt-3 flex items-center justify-between">
        <span className="text-12px text-faint">{text.length} chars · runs locally until API key is set</span>
        <div className="flex gap-2">
          <button className="btn-ghost">Paste example</button>
          <button className="btn-brand" onClick={() => onStart(text)} disabled={!text.trim()}>
            Start diagnosis
          </button>
        </div>
      </div>
    </section>
  );
}
