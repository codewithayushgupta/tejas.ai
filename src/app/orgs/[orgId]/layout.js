'use client'
import { useEffect } from 'react'
import { OrgSwitcher } from '@/app/components/OrgSwitcher'
import { NavBar } from '@/app/components/NavBar'
import { useParams, useRouter } from 'next/navigation'
import { useTenantStore } from '@/app/stores/useTenantStore'
import { useAuthStore } from '@/app/stores/useAuthStore'

export default function OrgLayout({ children }) {
  const { orgId } = useParams()
  const router = useRouter()
  const { currentOrg, setOrg, getOrgById } = useTenantStore()
  const { user } = useAuthStore()

  useEffect(() => {
    // If logged in and URL orgId doesn't match the user's org, redirect.
    if (user?.orgId && orgId !== user.orgId) {
      router.replace(`/orgs/${user.orgId}/dashboard`)
      return
    }
    // Otherwise set current org from URL (first load / refresh)
    const org = getOrgById(orgId)
    if (org) setOrg(org.id)
    else router.replace('/') // unknown org -> home
  }, [orgId, user?.orgId])

  return (
    <div className="min-h-screen">
      <NavBar />
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex items-center justify-between py-4">
          <h2 className="text-xl font-semibold">{currentOrg?.name}</h2>
          {/* Read-only org display */}
          <OrgSwitcher />
        </div>
        {children}
      </div>
    </div>
  )
}
