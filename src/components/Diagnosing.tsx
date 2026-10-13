import { diagQuestions } from '../data';

export default function Diagnosing({
  step,
  picked,
  onPick,
  onBack,
  onFinish,
  onSkip,
}: {
  step: number;
  picked: Record<string, string>;
  onPick: (q: string, opt: string) => void;
  onBack: () => void;
  onFinish: () => void;
  onSkip: () => void;
}) {
  const q = diagQuestions[step];
  const done = Object.keys(picked).length;
  return (
    <section className="card p-5">
      <div className="flex items-center justify-between">
        <h2 className="m-0 text-16px font-700 text-ink">{q.prompt}</h2>
        <span className="text-12px text-faint tabular-nums">
          {step + 1} / {diagQuestions.length}
        </span>
      </div>
      <div className="text-12px text-muted">{q.hint}</div>
      <div className="mt-2 h-1 overflow-hidden rounded-full bg-unseenbg">
        <div
          className="h-full bg-brand-600 transition-all"
          style={{ width: `${((done + 1) / diagQuestions.length) * 100}%` }}
        />
      </div>
      <div className="mt-3 flex flex-col gap-2">
        {q.options.map((o) => (
          <button
            key={o.id}
            onClick={() => onPick(q.id, o.id)}
            className={
              picked[q.id] === o.id
                ? 'rounded-6px border border-brand-700 bg-brand-50 px-3 py-2 text-left'
                : 'rounded-6px border border-line bg-card px-3 py-2 text-left hover:border-lineDark hover:bg-paper'
            }
          >
            <div className="text-14px font-600 text-ink">{o.label}</div>
            <div className="mono text-muted">{o.detail}</div>
          </button>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-between">
        <button className="btn-ghost" onClick={onBack} disabled={step === 0}>
          Back
        </button>
        <div className="flex items-center gap-2">
          <button className="btn-ghost" onClick={onSkip}>
            Just explain
          </button>
          {step < diagQuestions.length - 1 ? (
            <span className="text-12px text-faint">Select an option to continue</span>
          ) : (
            <button className="btn-brand" onClick={onFinish}>
              Confirm diagnosis
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
