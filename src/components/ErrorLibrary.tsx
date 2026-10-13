import { errorLibrary } from '../data';

export default function ErrorLibrary({ onUse }: { onUse: (msg: string) => void }) {
  return (
    <section className="card p-5">
      <div className="flex items-center justify-between">
        <h2 className="m-0 text-16px font-700 text-ink">Error library</h2>
        <span className="text-12px text-faint">3 most common classes · dummy counts</span>
      </div>
      <div className="mt-3 flex flex-col gap-3">
        {errorLibrary.map((e) => (
          <article key={e.id} className="rounded-6px border border-line p-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="m-0 text-14px font-700 text-ink">{e.title}</h3>
              <span className="text-12px text-faint tabular-nums">{e.count} seen</span>
            </div>
            <pre className="codeblock mt-2">{e.message}</pre>
            <div className="mt-2 grid grid-cols-1 gap-2 md:grid-cols-2">
              <div className="rounded-6px bg-paper p-2 text-13px leading-5">
                <span className="font-700 text-ink">Gap: </span>
                <span className="text-ink">{e.gap}</span>
              </div>
              <div className="rounded-6px bg-paper p-2 text-13px leading-5">
                <span className="font-700 text-ink">Fix: </span>
                <span className="text-ink">{e.fix}</span>
              </div>
            </div>
            <div className="mt-2 flex justify-end">
              <button className="btn-ghost" onClick={() => onUse(e.message)}>
                Diagnose this
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
