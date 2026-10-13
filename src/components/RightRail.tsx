import { history, reviewQueue } from '../data';

export default function RightRail() {
  return (
    <aside className="flex w-full flex-col gap-4 lg:w-80 lg:shrink-0">
      <section className="card p-4">
        <h3 className="m-0 text-13px font-700 uppercase tracking-wide text-muted">Session</h3>
        <dl className="mt-2 text-13px leading-6">
          <div className="flex justify-between border-b border-line py-1">
            <dt className="text-muted">Confidence</dt>
            <dd className="m-0 font-700 tabular-nums text-ink">82%</dd>
          </div>
          <div className="flex justify-between border-b border-line py-1">
            <dt className="text-muted">Likely gap</dt>
            <dd className="m-0 font-600 text-ink">State mutation</dd>
          </div>
          <div className="flex justify-between py-1">
            <dt className="text-muted">Questions used</dt>
            <dd className="m-0 tabular-nums text-ink">3 / 4 max</dd>
          </div>
        </dl>
      </section>

      <section className="card p-4">
        <h3 className="m-0 text-13px font-700 uppercase tracking-wide text-muted">Due review</h3>
        <ul className="m-0 mt-2 list-none p-0">
          {reviewQueue.map((r) => (
            <li key={r.id} className="mb-2 rounded-6px border border-line bg-paper p-2">
              <div className="text-13px font-700 text-ink">{r.concept}</div>
              <div className="text-12px text-muted tabular-nums">
                {r.due} · {r.items} items · {r.level}
              </div>
            </li>
          ))}
        </ul>
        <button className="btn-ghost w-full">Start review</button>
      </section>

      <section className="card p-4">
        <h3 className="m-0 text-13px font-700 uppercase tracking-wide text-muted">History</h3>
        <ul className="m-0 mt-2 list-none p-0">
          {history.map((h) => (
            <li key={h.id} className="border-b border-line py-2 last:border-0">
              <div className="text-13px font-600 text-ink">{h.symptom}</div>
              <div className="text-12px text-muted">
                {h.diagnosis} · {h.mode} · {h.when} ·{' '}
                <span className={h.result === 'passed' ? 'text-okgreen font-700' : 'text-gap font-700'}>
                  {h.result}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </aside>
  );
}
