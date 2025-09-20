'use client'
import { useTenantStore } from '@/app/stores/useTenantStore'

export function OrgSwitcher(){
  const { currentOrg } = useTenantStore()
  return (
    <div className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm">
      {currentOrg?.name || 'Organization'}
    </div>
  )
}
