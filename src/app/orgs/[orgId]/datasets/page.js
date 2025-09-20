'use client'
import { Panel } from '@/app/components/Panel'
import { useTenantStore } from '@/app/stores/useTenantStore'

export default function Datasets(){
  const { docsForCurrentOrg, reindexDoc, removeDoc } = useTenantStore()
  const docs = docsForCurrentOrg()
  return (
    <main className="space-y-6 pb-10">
      <Panel title="Datasets (RAG) — per-tenant">
        <div className="text-sm text-white/70 mb-3">Each company uses its own isolated vector store.</div>
        <div className="grid gap-3">
          {docs.map(d => (
            <div key={d.id} className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 p-3">
              <div>
                <div className="font-medium">{d.filename}</div>
                <div className="text-xs text-white/60">{d.size} • {d.status}</div>
              </div>
              <div className="flex gap-2">
                <button onClick={() => reindexDoc(d.id)} className="rounded-lg border border-white/10 bg-white/5 px-3 py-1 text-xs hover:bg-white/10">Re-embed</button>
                <button onClick={() => removeDoc(d.id)} className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-1 text-xs text-red-200 hover:bg-red-500/20">Remove</button>
              </div>
            </div>
          ))}
        </div>
        <button className="mt-4 rounded-xl border border-dashed border-white/15 bg-white/5 px-4 py-3 text-sm text-white/70 hover:bg-white/10">+ Add Document</button>
      </Panel>
    </main>
  )
}
