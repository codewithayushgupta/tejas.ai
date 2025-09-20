'use client'
import { Panel } from '@/app/components/Panel'
import { AdminTable } from '@/app/components/AdminTable'

export default function AdminPage(){
  return (
    <main className="space-y-6 pb-10">
      <Panel title="Admin – Q&A Review">
        <p className="text-sm text-white/70 mb-3">
          Review questions, refine answers, and re-embed them into your organization’s vector store.
        </p>
        <AdminTable />
      </Panel>
    </main>
  )
}
