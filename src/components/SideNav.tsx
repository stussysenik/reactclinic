import { clsx } from 'clsx';

export type Tab = 'diagnose' | 'errors' | 'concepts' | 'review';

const items: { id: Tab; label: string; meta: string }[] = [
  { id: 'diagnose', label: 'Diagnose', meta: 'New session' },
  { id: 'errors', label: 'Error library', meta: '132 entries' },
  { id: 'concepts', label: 'Concept map', meta: '12 nodes' },
  { id: 'review', label: 'Review', meta: '3 due' },
];

export default function SideNav({ tab, setTab }: { tab: Tab; setTab: (t: Tab) => void }) {
  return (
    <nav className="w-52 shrink-0 border-r border-line bg-card px-3 py-4">
      <div className="label px-2">Workspace</div>
      <ul className="m-0 list-none p-0">
        {items.map((it) => (
          <li key={it.id} className="mb-1">
            <button
              onClick={() => setTab(it.id)}
              className={clsx(
                'w-full flex items-center justify-between rounded-6px border px-3 py-2 text-left text-14px',
                tab === it.id
                  ? 'border-ink bg-ink text-white'
                  : 'border-transparent bg-transparent text-ink hover:border-line hover:bg-paper',
              )}
            >
              <span className="font-600">{it.label}</span>
              <span
                className={clsx(
                  'text-11px tabular-nums',
                  tab === it.id ? 'text-white/70' : 'text-faint',
                )}
              >
                {it.meta}
              </span>
            </button>
          </li>
        ))}
      </ul>
      <div className="mt-4 rounded-6px border border-line bg-paper p-3">
        <div className="text-12px font-700 text-ink">How it works</div>
        <ol className="m-0 mt-1 list-decimal pl-4 text-12px leading-5 text-muted">
          <li>Describe the symptom</li>
          <li>Answer 2–4 questions</li>
          <li>Get the fix + a check</li>
        </ol>
      </div>
    </nav>
  );
}
