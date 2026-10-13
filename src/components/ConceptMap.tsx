import { clsx } from 'clsx';
import { concepts, type ConceptStatus } from '../data';

const dot: Record<ConceptStatus, string> = {
  gap: 'bg-gap',
  learning: 'bg-[#B45309]',
  verified: 'bg-okgreen',
  unseen: 'bg-[#C9C6BC]',
};

const pill: Record<ConceptStatus, string> = {
  gap: 'border-line bg-gapbg text-gap',
  learning: 'border-line bg-learnyellowbg text-learnyellow',
  verified: 'border-line bg-okgreenbg text-okgreen',
  unseen: 'border-line bg-unseenbg text-muted',
};

const label: Record<ConceptStatus, string> = {
  gap: 'Gap',
  learning: 'Learning',
  verified: 'Verified',
  unseen: 'Unseen',
};

export default function ConceptMap({ compact = false }: { compact?: boolean }) {
  return (
    <section className="card p-5">
      <div className="flex items-center justify-between">
        <h2 className="m-0 text-16px font-700 text-ink">Concept map</h2>
        <div className="flex gap-3 text-11px text-muted">
          <span className="flex items-center gap-1"><i className={clsx('inline-block h-2 w-2 rounded-full', dot.gap)} /> Gap</span>
          <span className="flex items-center gap-1"><i className={clsx('inline-block h-2 w-2 rounded-full', dot.learning)} /> Learning</span>
          <span className="flex items-center gap-1"><i className={clsx('inline-block h-2 w-2 rounded-full', dot.verified)} /> Verified</span>
          <span className="flex items-center gap-1"><i className={clsx('inline-block h-2 w-2 rounded-full', dot.unseen)} /> Unseen</span>
        </div>
      </div>
      <div className={clsx('mt-3 grid gap-2', compact ? 'grid-cols-2' : 'grid-cols-2 md:grid-cols-3')}>
        {concepts.map((c) => (
          <div key={c.id} className="rounded-6px border border-line bg-card p-3 hover:border-lineDark">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-14px font-700 text-ink">
                <i className={clsx('inline-block h-2 w-2 rounded-full', dot[c.status])} />
                {c.name}
              </span>
              <span className={clsx('rounded-full border px-2 py-0 text-10px font-700 uppercase tracking-wide', pill[c.status])}>
                {label[c.status]}
              </span>
            </div>
            {!compact && <div className="mt-1 text-12px leading-5 text-muted">{c.blurb}</div>}
            <div className="mt-2 flex items-center justify-between text-11px text-faint tabular-nums">
              <span>{c.area}</span>
              <span>{c.score === null ? '—' : `${c.score}% · ${c.updated}`}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
