import { groqModel, usingLiveApi } from '../api';

export default function TopBar({ used, quota }: { used: number; quota: number }) {
  const pct = Math.round((used / quota) * 100);
  return (
    <header className="flex items-center justify-between border-b border-line bg-card px-5 py-3">
      <div className="flex items-center gap-3">
        <div className="flex h-8 w-8 items-center justify-center rounded-6px bg-brand-700 text-white text-16px font-800">
          +
        </div>
        <div>
          <div className="text-15px font-700 leading-5 text-ink">ReactClinic</div>
          <div className="text-12px leading-4 text-muted">Diagnose first. Then explain.</div>
        </div>
        <span
          className="ml-2 rounded-full border border-line bg-paper px-2 py-0.5 text-11px font-600 text-muted"
          title={usingLiveApi ? `Groq key detected · ${groqModel}` : 'No API key — showing dummy data'}
        >
          {usingLiveApi ? `Live · ${groqModel}` : 'Local · dummy data'}
        </span>
      </div>
      <div className="flex items-center gap-3">
        <div className="hidden items-center gap-2 sm:flex">
          <span className="text-12px text-muted tabular-nums">
            {used}/{quota} diagnoses today
          </span>
          <div className="h-1.5 w-24 overflow-hidden rounded-full bg-unseenbg">
            <div className="h-full rounded-full bg-brand-600" style={{ width: `${pct}%` }} />
          </div>
        </div>
        <button className="btn-ghost">Docs</button>
        <button className="btn-primary">Upgrade · $8/mo</button>
      </div>
    </header>
  );
}
