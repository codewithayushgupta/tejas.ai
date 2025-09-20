'use client'
import { MetricCard } from '@/app/components/MetricCard'
import { Panel } from '@/app/components/Panel'
import { useTenantStore } from '@/app/stores/useTenantStore'

export default function Dashboard() {
  const { docsForCurrentOrg, chatsForCurrentOrg } = useTenantStore()
  return (
    <main className="space-y-6 pb-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <MetricCard title="Documents" value={docsForCurrentOrg().length} caption="Indexed" />
        <MetricCard title="Chat Sessions" value={chatsForCurrentOrg().length} caption="Saved to SQLite" />
        <MetricCard title="Tokens (Est.)" value={'12.8k'} caption="This month" />
      </div>
      <Panel title="Quick Actions">
        <div className="flex flex-wrap gap-3 text-sm">
          <a className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 hover:bg-white/10" href="../datasets">Manage Datasets</a>
          <a className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 hover:bg-white/10" href="../chat">Open Chat</a>
          <a className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 hover:bg-white/10" href="../settings">Model Settings</a>
        </div>
      </Panel>
    </main>
  )
}
