import { LuArrowDown, LuDatabase, LuMonitorSmartphone, LuWorkflow } from 'react-icons/lu'
import { padosmeArchitecture as arch } from '../data/portfolio'

function Arrow({ label }: { label: string }) {
  return (
    <div className="flex items-center justify-center gap-2 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted" aria-hidden>
      <LuArrowDown className="h-3.5 w-3.5 text-sky" />
      {label}
    </div>
  )
}

/** Simplified PadosMe architecture: clients → service domains → event bus → data stores. */
export default function ArchitectureDiagram() {
  return (
    <figure id="architecture" className="mt-8 scroll-mt-24 rounded-xl border border-line bg-ink/60 p-4 sm:p-5">
      <figcaption className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <span className="font-display text-sm font-semibold text-head">PadosMe platform architecture (simplified)</span>
        <span className="inline-flex items-center gap-1.5 text-[11px] text-muted">
          <span className="h-2.5 w-2.5 rounded-sm border border-sky bg-sky/25" /> Services I built
        </span>
      </figcaption>

      {/* clients */}
      <div className="flex flex-wrap items-center justify-center gap-2 rounded-lg border border-line bg-card px-3 py-2.5">
        <LuMonitorSmartphone className="h-4 w-4 text-sky" aria-hidden />
        {arch.clients.map((c) => (
          <span key={c} className="rounded-md border border-line bg-ink/60 px-2 py-0.5 text-[11px] text-body">
            {c}
          </span>
        ))}
      </div>

      <Arrow label="REST · WebSocket" />

      {/* service domains */}
      <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
        {arch.domains.map((d) => (
          <div key={d.name} className="rounded-lg border border-line bg-card p-3">
            <p className="mb-2 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-sky">{d.name}</p>
            <ul className="flex flex-wrap gap-1.5">
              {d.services.map((s) => (
                <li
                  key={s.name}
                  className={
                    'mine' in s && s.mine
                      ? 'rounded-md border border-sky bg-sky/20 px-2 py-0.5 text-[11px] font-semibold text-head'
                      : 'rounded-md border border-line bg-ink/60 px-2 py-0.5 text-[11px] text-body'
                  }
                >
                  {s.name}
                  {'mine' in s && s.mine && <span className="sr-only"> (built by me)</span>}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <Arrow label="publish · subscribe" />

      {/* event bus */}
      <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 rounded-lg border border-primary/50 bg-primary/10 px-3 py-2.5 text-center">
        <LuWorkflow className="h-4 w-4 text-sky" aria-hidden />
        <span className="text-xs font-semibold text-head">{arch.bus.name}</span>
        <span className="text-[11px] text-muted">{arch.bus.detail}</span>
      </div>

      <Arrow label="persist" />

      {/* data stores */}
      <div className="grid gap-2.5 sm:grid-cols-3">
        {arch.stores.map((s) => (
          <div key={s.name} className="flex items-center gap-2.5 rounded-lg border border-line bg-card px-3 py-2.5">
            <LuDatabase className="h-4 w-4 shrink-0 text-sky" aria-hidden />
            <div>
              <p className="text-xs font-semibold text-head">{s.name}</p>
              <p className="text-[11px] text-muted">{s.detail}</p>
            </div>
          </div>
        ))}
      </div>
    </figure>
  )
}
